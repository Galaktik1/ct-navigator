import { useMemo, useState } from "react";
import {
  BarChart3,
  Brain,
  Building2,
  CheckCircle2,
  ClipboardList,
  Database,
  Home,
  Lock,
  LogIn,
  Map,
  Navigation,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

import type { Answer, Enterprise } from "./shared/types";
import { criteria, domains, questions } from "./shared/constants/maturityModel";
import {
  calculateMaturity,
  getMaturityLevelLabel,
} from "./features/maturity-analysis/calculateMaturity";
import { generateRecommendations } from "./features/recommendation-engine/generateRecommendations";
import { buildRoadmap } from "./features/roadmap-builder/buildRoadmap";
import { predictMaturity } from "./features/ml-prediction/predictMaturity";

type AppMode = "login" | "workspace" | "analysis";
type Screen = "home" | "profile" | "dashboard" | "recommendations" | "roadmap" | "ml";

const demoEnterprise: Enterprise = {
  id: "demo-enterprise",
  name: "ООО «Севернефтегаз-Демо»",
  type: "Нефтегазодобывающее предприятие",
  segment: "Добыча и подготовка углеводородного сырья",
  scale: "Среднее предприятие",
  employees: "500–2000 сотрудников",
  assets: "10–50 производственных объектов",
  automationLevel: "Частичная автоматизация",
  closedLoop: true,
};

const demoAnswers: Answer[] = questions.map((question) => {
  const criterionId = question.criterionId;
  let value = 3;

  if (criterionId.startsWith("data")) value = 2;
  if (criterionId.startsWith("assets")) value = 2;
  if (criterionId.startsWith("strategy")) value = 2;
  if (criterionId.startsWith("people")) value = 2;
  if (criterionId.startsWith("it")) value = 3;
  if (criterionId.startsWith("processes")) value = 3;

  if (criterionId === "data_3" || criterionId === "data_4") value = 1;
  if (criterionId === "assets_2" || criterionId === "assets_5") value = 1;
  if (criterionId === "it_4") value = 2;

  return { questionId: question.id, value };
});

function App() {
  const [mode, setMode] = useState<AppMode>("login");
  const [screen, setScreen] = useState<Screen>("home");
  const [enterprise] = useState<Enterprise>(demoEnterprise);
  const [answers, setAnswers] = useState<Answer[]>(demoAnswers);
  const [activeDomainId, setActiveDomainId] = useState(domains[0].id);

  const result = useMemo(() => calculateMaturity(answers), [answers]);
  const recommendations = useMemo(() => generateRecommendations(result), [result]);
  const roadmap = useMemo(() => buildRoadmap(recommendations), [recommendations]);
  const prediction = useMemo(
    () => predictMaturity(result, recommendations),
    [result, recommendations]
  );

  const activeDomain = domains.find((domain) => domain.id === activeDomainId) ?? domains[0];

  const domainChartData = domains.map((domain) => ({
    domain: shortDomainName(domain.title),
    score:
      result.domainScores.find((item) => item.domainId === domain.id)?.score ?? 0,
  }));

  const radarData = domainChartData.map((item) => ({
    subject: item.domain,
    value: item.score,
  }));

  function updateAnswer(questionId: string, value: number) {
    setAnswers((currentAnswers) =>
      currentAnswers.map((answer) =>
        answer.questionId === questionId ? { ...answer, value } : answer
      )
    );
  }

  function startAnalysis() {
    setMode("analysis");
    setTimeout(() => {
      setMode("workspace");
      setScreen("dashboard");
    }, 1800);
  }

  if (mode === "login") {
    return <LoginScreen onLogin={() => setMode("workspace")} />;
  }

  if (mode === "analysis") {
    return <AnalysisLoading />;
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 px-8 py-4 backdrop-blur">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 text-white shadow-md">
              <Navigation size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-blue-900">ЦТ-Навигатор</h1>
              <p className="text-sm text-slate-500">
                Рабочий кабинет оценки цифровой зрелости
              </p>
            </div>
          </div>

          <button
            onClick={startAnalysis}
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
          >
            <PlayCircle size={18} />
            Запустить анализ
          </button>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1500px] gap-6 px-8 py-6 lg:grid-cols-[270px_1fr]">
        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
          <MenuButton active={screen === "home"} onClick={() => setScreen("home")} icon={<Home size={18} />} label="Рабочий стол" />
          <MenuButton active={screen === "profile"} onClick={() => setScreen("profile")} icon={<ClipboardList size={18} />} label="Цифровой профиль" />
          <MenuButton active={screen === "dashboard"} onClick={() => setScreen("dashboard")} icon={<BarChart3 size={18} />} label="Аналитика" />
          <MenuButton active={screen === "recommendations"} onClick={() => setScreen("recommendations")} icon={<CheckCircle2 size={18} />} label="Рекомендации" />
          <MenuButton active={screen === "roadmap"} onClick={() => setScreen("roadmap")} icon={<Map size={18} />} label="Дорожная карта" />
          <MenuButton active={screen === "ml"} onClick={() => setScreen("ml")} icon={<Brain size={18} />} label="ML-прогноз" />

          <div className="mt-4 rounded-xl bg-blue-50 p-4 text-xs leading-5 text-blue-800">
            <b>Демо-кейс:</b><br />
            нефтегазодобывающее предприятие среднего масштаба, частичная автоматизация, закрытый контур.
          </div>

          <div className="mt-3 rounded-xl bg-violet-50 p-4 text-xs leading-5 text-violet-800">
            <b>Статус:</b><br />
            расчётный, экспертный и прогнозный контуры активны.
          </div>
        </aside>

        <main className="space-y-5">
          {screen === "home" && (
            <WorkspaceHome
              enterprise={enterprise}
              resultIndex={result.integralIndex}
              resultLevel={getMaturityLevelLabel(result.level)}
              predictionIndex={prediction.predictedIndex}
              recommendationsCount={recommendations.length}
              onProfile={() => setScreen("profile")}
              onStartAnalysis={startAnalysis}
            />
          )}

          {screen === "profile" && (
            <ProfileScreen
              activeDomain={activeDomain}
              activeDomainId={activeDomainId}
              answers={answers}
              setActiveDomainId={setActiveDomainId}
              updateAnswer={updateAnswer}
              onCalculate={startAnalysis}
            />
          )}

          {screen === "dashboard" && (
            <DashboardScreen
              enterprise={enterprise}
              resultIndex={result.integralIndex}
              resultLevel={getMaturityLevelLabel(result.level)}
              predictionIndex={prediction.predictedIndex}
              predictionGrowth={prediction.growth}
              domainChartData={domainChartData}
              radarData={radarData}
            />
          )}

          {screen === "recommendations" && (
            <RecommendationsScreen recommendations={recommendations} />
          )}

          {screen === "roadmap" && <RoadmapScreen roadmap={roadmap} />}

          {screen === "ml" && (
            <MlScreen
              currentIndex={prediction.currentIndex}
              predictedIndex={prediction.predictedIndex}
              growth={prediction.growth}
              factors={prediction.keyFactors}
            />
          )}
        </main>
      </div>
    </div>
  );
}

function LoginScreen({ onLogin }: { onLogin: () => void }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 via-white to-violet-50 px-6">
      <div className="grid w-full max-w-6xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl lg:grid-cols-2">
        <div className="p-10">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-white shadow-md">
              <Navigation size={30} />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-blue-900">ЦТ-Навигатор</h1>
              <p className="text-sm text-slate-500">Digital Transformation Navigator</p>
            </div>
          </div>

          <h2 className="mt-12 text-4xl font-bold leading-tight text-slate-950">
            Система поддержки цифровой трансформации нефтегазовых предприятий
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            Прототип объединяет оценку цифровой зрелости, базу знаний,
            рекомендательный механизм, дорожную карту и ML-прогноз развития.
          </p>

          <button
            onClick={onLogin}
            className="mt-8 flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-sm hover:bg-blue-700"
          >
            <LogIn size={20} />
            Войти в систему
          </button>
        </div>

        <div className="bg-blue-950 p-10 text-white">
          <div className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur">
            <p className="text-sm uppercase tracking-[0.3em] text-blue-200">
              Контуры системы
            </p>
            <div className="mt-8 space-y-5">
              <LoginFeature icon={<ClipboardList />} title="Оценочный контур" text="36 критериев по 6 доменам цифровой зрелости." />
              <LoginFeature icon={<Database />} title="База знаний" text="Связь проблемных зон с рекомендациями и KPI." />
              <LoginFeature icon={<Brain />} title="ML-прогноз" text="Прогноз изменения зрелости после реализации инициатив." />
              <LoginFeature icon={<Lock />} title="Закрытый контур" text="Расчёты выполняются локально без передачи данных наружу." />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AnalysisLoading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
      <div className="w-full max-w-xl rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-xl">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-blue-600">
          <Brain size={34} />
        </div>
        <h2 className="mt-6 text-2xl font-bold text-blue-950">
          Выполняется анализ цифровой зрелости
        </h2>
        <p className="mt-3 text-slate-500">
          Система рассчитывает индекс, выявляет дефициты, обращается к базе знаний и формирует ML-прогноз.
        </p>
        <div className="mt-8 h-3 overflow-hidden rounded-full bg-slate-100">
          <div className="h-full w-2/3 animate-pulse rounded-full bg-blue-600" />
        </div>
        <p className="mt-4 text-sm font-medium text-blue-700">
          Аналитический контур активен...
        </p>
      </div>
    </div>
  );
}

function WorkspaceHome({
  enterprise,
  resultIndex,
  resultLevel,
  predictionIndex,
  recommendationsCount,
  onProfile,
  onStartAnalysis,
}: {
  enterprise: Enterprise;
  resultIndex: number;
  resultLevel: string;
  predictionIndex: number;
  recommendationsCount: number;
  onProfile: () => void;
  onStartAnalysis: () => void;
}) {
  return (
    <>
      <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
              <Sparkles size={18} />
              Демонстрационный рабочий кабинет
            </div>
            <h2 className="mt-6 text-3xl font-bold text-blue-950">
              Добро пожаловать в ЦТ-Навигатор
            </h2>
            <p className="mt-3 max-w-3xl text-slate-600">
              Запустите оценку цифровой зрелости, просмотрите аналитику,
              рекомендации, дорожную карту и прогноз развития предприятия.
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={onProfile}
              className="rounded-xl border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50"
            >
              Открыть профиль
            </button>
            <button
              onClick={onStartAnalysis}
              className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white shadow-sm hover:bg-blue-700"
            >
              Запустить анализ
            </button>
          </div>
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-4">
        <MiniCard title="Предприятие" value={enterprise.name} icon={<Building2 size={20} />} />
        <MiniCard title="Индекс зрелости" value={`${resultIndex} • ${resultLevel}`} icon={<Zap size={20} />} />
        <MiniCard title="Рекомендации" value={`${recommendationsCount} инициатив`} icon={<CheckCircle2 size={20} />} />
        <MiniCard title="ML-прогноз" value={`${predictionIndex} после инициатив`} icon={<Brain size={20} />} />
      </section>
    </>
  );
}

function ProfileScreen({
  activeDomain,
  activeDomainId,
  answers,
  setActiveDomainId,
  updateAnswer,
  onCalculate,
}: {
  activeDomain: (typeof domains)[number];
  activeDomainId: string;
  answers: Answer[];
  setActiveDomainId: (id: string) => void;
  updateAnswer: (questionId: string, value: number) => void;
  onCalculate: () => void;
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-blue-950">Цифровой профиль предприятия</h2>
          <p className="mt-1 text-sm text-slate-500">
            Оцените уровень зрелости по шкале от 1 до 5.
          </p>
        </div>
        <button
          onClick={onCalculate}
          className="rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700"
        >
          Рассчитать зрелость
        </button>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-12">
        <aside className="rounded-2xl border border-slate-200 bg-slate-50 p-3 lg:col-span-3">
          {domains.map((domain) => (
            <button
              key={domain.id}
              onClick={() => setActiveDomainId(domain.id)}
              className={`mb-2 w-full rounded-xl px-3 py-3 text-left text-sm transition ${activeDomainId === domain.id
                  ? "bg-blue-600 font-semibold text-white shadow-sm"
                  : "text-slate-600 hover:bg-white"
                }`}
            >
              {domain.title}
            </button>
          ))}
        </aside>

        <div className="lg:col-span-9">
          <h3 className="text-lg font-bold text-slate-950">{activeDomain.title}</h3>
          <p className="mt-1 text-sm text-slate-500">{activeDomain.description}</p>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {criteria
              .filter((criterion) => criterion.domainId === activeDomain.id)
              .map((criterion) => {
                const question = questions.find(
                  (item) => item.criterionId === criterion.id
                );
                const answer = answers.find(
                  (item) => item.questionId === question?.id
                );

                return (
                  <div
                    key={criterion.id}
                    className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                  >
                    <p className="font-bold text-slate-900">{criterion.title}</p>
                    <p className="mt-1 min-h-10 text-xs leading-5 text-slate-500">
                      {criterion.description}
                    </p>

                    <div className="mt-4 flex gap-2">
                      {[1, 2, 3, 4, 5].map((value) => (
                        <button
                          key={value}
                          onClick={() => question && updateAnswer(question.id, value)}
                          className={`h-9 w-9 rounded-lg border text-sm font-semibold transition ${answer?.value === value
                              ? "border-blue-600 bg-blue-600 text-white"
                              : "border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-400"
                            }`}
                        >
                          {value}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* Остальные экраны */

function DashboardScreen(props: any) {
  return (
    <>
      <section className="grid gap-5 lg:grid-cols-12">
        <EnterpriseCard enterprise={props.enterprise} />
        <KpiCard title="Индекс зрелости" value={props.resultIndex} subtitle={props.resultLevel} color="emerald" icon={<Zap size={22} />} />
        <KpiCard title="ML-прогноз" value={props.predictionIndex} subtitle={`прирост +${props.predictionGrowth}`} color="violet" icon={<Brain size={22} />} />
      </section>

      <section className="grid gap-5 lg:grid-cols-2">
        <ChartCard title="Профиль зрелости по доменам" icon={<BarChart3 size={22} />}>
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={props.domainChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="domain" tick={{ fontSize: 11 }} />
              <YAxis domain={[0, 5]} tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="score" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Радар цифровой зрелости" icon={<Database size={22} />}>
          <ResponsiveContainer width="100%" height={320}>
            <RadarChart data={props.radarData}>
              <PolarGrid stroke="#cbd5e1" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11 }} />
              <PolarRadiusAxis domain={[0, 5]} tick={{ fontSize: 10 }} />
              <Radar name="Зрелость" dataKey="value" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.25} />
            </RadarChart>
          </ResponsiveContainer>
        </ChartCard>
      </section>
    </>
  );
}

function RecommendationsScreen({ recommendations }: any) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-bold text-blue-950">Рекомендации системы</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {recommendations.map((recommendation: any) => (
          <div key={recommendation.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-bold text-slate-950">{recommendation.title}</h3>
              <span className="rounded-lg bg-red-50 px-2 py-1 text-xs font-semibold text-red-600">
                {recommendation.priority}
              </span>
            </div>
            <p className="mt-3 text-sm text-slate-500">{recommendation.problem}</p>
            <p className="mt-3 text-sm leading-6 text-slate-700">{recommendation.description}</p>
            <p className="mt-3 text-xs font-medium text-blue-700">KPI: {recommendation.kpi}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function RoadmapScreen({ roadmap }: any) {
  const horizons = ["0-6 месяцев", "6-12 месяцев", "12-18 месяцев"];

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-bold text-blue-950">Дорожная карта цифровой трансформации</h2>
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {horizons.map((horizon) => (
          <div key={horizon} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <h3 className="font-bold text-blue-900">{horizon}</h3>
            <div className="mt-4 space-y-3">
              {roadmap
                .filter((item: any) => item.horizon === horizon)
                .map((item: any) => (
                  <div key={item.id} className="rounded-xl bg-white p-4 shadow-sm">
                    <p className="font-semibold text-slate-900">{item.title}</p>
                    <p className="mt-2 text-sm text-slate-500">{item.expectedEffect}</p>
                    <span className="mt-3 inline-block rounded-lg bg-red-50 px-2 py-1 text-xs font-semibold text-red-600">
                      {item.priority}
                    </span>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function MlScreen({ currentIndex, predictedIndex, growth, factors }: any) {
  return (
    <section className="grid gap-5 lg:grid-cols-12">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5">
        <h2 className="text-xl font-bold text-blue-950">ML-прогноз цифровой зрелости</h2>
        <div className="mt-8 grid grid-cols-3 gap-4">
          <MiniMetric label="Сейчас" value={currentIndex} />
          <MiniMetric label="Прогноз" value={predictedIndex} />
          <MiniMetric label="Прирост" value={`+${growth}`} />
        </div>
        <div className="mt-6 rounded-2xl border border-violet-200 bg-violet-50 p-4 text-sm font-medium text-violet-800">
          <div className="flex items-center gap-2">
            <Lock size={18} />
            Данные не передаются во внешние сервисы. Расчёт выполняется локально.
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-7">
        <h3 className="font-bold text-blue-950">Ключевые факторы влияния</h3>
        <div className="mt-6 space-y-5">
          {factors.map((factor: any) => (
            <div key={factor.factor}>
              <div className="mb-2 flex justify-between text-sm">
                <span className="font-medium text-slate-700">{factor.factor}</span>
                <span className="font-bold text-blue-700">{factor.importance}</span>
              </div>
              <div className="h-3 rounded-full bg-slate-100">
                <div className="h-3 rounded-full bg-blue-600" style={{ width: `${Math.min(100, factor.importance * 20)}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LoginFeature({ icon, title, text }: any) {
  return (
    <div className="flex gap-4">
      <div className="text-blue-200">{icon}</div>
      <div>
        <p className="font-bold">{title}</p>
        <p className="mt-1 text-sm text-blue-100">{text}</p>
      </div>
    </div>
  );
}

function EnterpriseCard({ enterprise }: { enterprise: Enterprise }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-6">
      <h2 className="text-lg font-bold text-blue-950">Карточка предприятия</h2>
      <div className="mt-5 space-y-2 text-sm text-slate-600">
        <p className="text-xl font-bold text-slate-950">{enterprise.name}</p>
        <p>{enterprise.type}</p>
        <p>{enterprise.segment}</p>
        <p>{enterprise.scale} • {enterprise.employees}</p>
        <p>{enterprise.assets} • {enterprise.automationLevel}</p>
        <p className="mt-3 inline-flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 font-medium text-blue-700">
          <ShieldCheck size={16} />
          Производственный контур закрыт
        </p>
      </div>
    </div>
  );
}

function MenuButton({ active, onClick, icon, label }: any) {
  return (
    <button
      onClick={onClick}
      className={`mb-2 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition ${active ? "bg-blue-600 text-white shadow-sm" : "text-slate-600 hover:bg-slate-50"
        }`}
    >
      {icon}
      {label}
    </button>
  );
}

function KpiCard({ icon, title, value, subtitle, color }: any) {
  const colorClass =
    color === "emerald" ? "text-emerald-600 bg-emerald-50" : "text-violet-600 bg-violet-50";
  const valueClass = color === "emerald" ? "text-emerald-600" : "text-violet-600";

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-3">
      <div className="flex items-center gap-3">
        <div className={`rounded-xl p-2 ${colorClass}`}>{icon}</div>
        <h2 className="text-lg font-bold text-blue-950">{title}</h2>
      </div>
      <p className={`mt-7 text-5xl font-bold ${valueClass}`}>{value}</p>
      <p className="mt-2 text-sm text-slate-500">{subtitle}</p>
    </div>
  );
}

function MiniCard({ icon, title, value }: any) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-3 text-blue-700">
        {icon}
        <span className="text-sm font-semibold">{title}</span>
      </div>
      <p className="mt-3 font-bold text-slate-900">{value}</p>
    </div>
  );
}

function MiniMetric({ label, value }: any) {
  return (
    <div className="rounded-2xl bg-slate-50 p-4 text-center">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-2 text-3xl font-bold text-blue-700">{value}</p>
    </div>
  );
}

function ChartCard({ title, icon, children }: any) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center gap-3">
        <div className="rounded-xl bg-blue-50 p-2 text-blue-600">{icon}</div>
        <h2 className="text-lg font-bold text-blue-950">{title}</h2>
      </div>
      {children}
    </div>
  );
}

function shortDomainName(title: string): string {
  return title
    .replace("Стратегия и управление ЦТ", "Стратегия")
    .replace("Бизнес-процессы и производственный контур", "Бизнес-процессы")
    .replace("Управление активами и ТОиР", "Активы")
    .replace("Данные, интеграция и аналитика", "Данные")
    .replace("Технологическая инфраструктура и ИТ-ландшафт", "ИТ")
    .replace("Организационная готовность и компетенции", "Организация");
}

export default App;
