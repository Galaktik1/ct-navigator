import type { Domain, Criterion, Question } from "../types";

export const domains: Domain[] = [
    {
        id: "strategy",
        title: "Стратегия и управление ЦТ",
        description: "Оценка цифровой стратегии, KPI, портфеля инициатив и управленческой ответственности.",
    },
    {
        id: "processes",
        title: "Бизнес-процессы и производственный контур",
        description: "Оценка цифровизации производственных и обеспечивающих процессов.",
    },
    {
        id: "assets",
        title: "Управление активами и ТОиР",
        description: "Оценка цифрового управления оборудованием, ремонтами и надежностью.",
    },
    {
        id: "data",
        title: "Данные, интеграция и аналитика",
        description: "Оценка качества данных, интеграции систем, BI и прогнозной аналитики.",
    },
    {
        id: "it",
        title: "Технологическая инфраструктура и ИТ-ландшафт",
        description: "Оценка ИТ-архитектуры, инфраструктуры, безопасности и импортонезависимости.",
    },
    {
        id: "people",
        title: "Организационная готовность и компетенции",
        description: "Оценка цифровых компетенций, обучения и культуры изменений.",
    },
];

export const criteria: Criterion[] = [
    { id: "strategy_1", domainId: "strategy", title: "Цифровая стратегия", description: "Наличие утвержденной стратегии цифровой трансформации." },
    { id: "strategy_2", domainId: "strategy", title: "KPI цифровой трансформации", description: "Наличие измеримых показателей цифрового развития." },
    { id: "strategy_3", domainId: "strategy", title: "Портфель инициатив", description: "Управление цифровыми проектами как единым портфелем." },
    { id: "strategy_4", domainId: "strategy", title: "Ответственные роли", description: "Наличие CDO/проектного офиса/ответственных за ЦТ." },
    { id: "strategy_5", domainId: "strategy", title: "Бюджетирование ЦТ", description: "Выделение бюджета на цифровые инициативы." },
    { id: "strategy_6", domainId: "strategy", title: "Мониторинг эффекта", description: "Контроль результата и экономического эффекта цифровых проектов." },

    { id: "processes_1", domainId: "processes", title: "Цифровизация добычи", description: "Использование цифровых инструментов в производственном контуре." },
    { id: "processes_2", domainId: "processes", title: "Сквозные процессы", description: "Наличие сквозных процессов между подразделениями." },
    { id: "processes_3", domainId: "processes", title: "Оперативный контроль", description: "Использование цифровых панелей и диспетчерских интерфейсов." },
    { id: "processes_4", domainId: "processes", title: "Документооборот", description: "Цифровизация согласований и производственной документации." },
    { id: "processes_5", domainId: "processes", title: "Регламентация процессов", description: "Наличие описанных и управляемых цифровых процессов." },
    { id: "processes_6", domainId: "processes", title: "Контроль отклонений", description: "Фиксация и анализ отклонений в производственных процессах." },

    { id: "assets_1", domainId: "assets", title: "Реестр активов", description: "Наличие цифрового реестра оборудования и объектов." },
    { id: "assets_2", domainId: "assets", title: "EAM/ТОиР", description: "Использование системы управления ремонтами и обслуживанием." },
    { id: "assets_3", domainId: "assets", title: "Учет отказов", description: "Цифровая фиксация отказов, ремонтов и причин простоев." },
    { id: "assets_4", domainId: "assets", title: "Мониторинг состояния", description: "Использование датчиков и мониторинга оборудования." },
    { id: "assets_5", domainId: "assets", title: "Предиктивное обслуживание", description: "Прогнозирование отказов и планирование ТОиР по состоянию." },
    { id: "assets_6", domainId: "assets", title: "Анализ надежности", description: "Использование показателей надежности оборудования." },

    { id: "data_1", domainId: "data", title: "Качество данных", description: "Актуальность, полнота и непротиворечивость данных." },
    { id: "data_2", domainId: "data", title: "Единые справочники", description: "Наличие MDM и единых справочников." },
    { id: "data_3", domainId: "data", title: "Интеграция систем", description: "Связь ERP, EAM, SCADA, MES и BI." },
    { id: "data_4", domainId: "data", title: "Хранилище данных", description: "Наличие DWH/Data Lake/витрин данных." },
    { id: "data_5", domainId: "data", title: "BI-аналитика", description: "Использование дашбордов и управленческой отчетности." },
    { id: "data_6", domainId: "data", title: "ML и прогнозирование", description: "Использование прогнозной аналитики и моделей машинного обучения." },

    { id: "it_1", domainId: "it", title: "Корпоративные системы", description: "Наличие ERP, MES, SCADA, EAM и других систем." },
    { id: "it_2", domainId: "it", title: "Интеграционный слой", description: "Наличие API, ESB или других механизмов обмена." },
    { id: "it_3", domainId: "it", title: "Отказоустойчивость", description: "Резервирование и надежность ИТ-инфраструктуры." },
    { id: "it_4", domainId: "it", title: "Информационная безопасность", description: "Защита данных и критической инфраструктуры." },
    { id: "it_5", domainId: "it", title: "Импортонезависимость", description: "Использование отечественных или контролируемых решений." },
    { id: "it_6", domainId: "it", title: "Архитектурная целостность", description: "Описание и управляемость ИТ-ландшафта." },

    { id: "people_1", domainId: "people", title: "Цифровые компетенции", description: "Навыки сотрудников в области цифровых инструментов." },
    { id: "people_2", domainId: "people", title: "Обучение персонала", description: "Регулярность программ цифрового обучения." },
    { id: "people_3", domainId: "people", title: "Команды ЦТ", description: "Наличие команд цифровой трансформации." },
    { id: "people_4", domainId: "people", title: "Межфункциональность", description: "Взаимодействие ИТ, бизнеса, производства и ТОиР." },
    { id: "people_5", domainId: "people", title: "Готовность к изменениям", description: "Готовность сотрудников принимать новые цифровые практики." },
    { id: "people_6", domainId: "people", title: "Культура данных", description: "Использование данных в ежедневном управлении." },
];

export const questions: Question[] = criteria.map((criterion) => ({
    id: `q_${criterion.id}`,
    criterionId: criterion.id,
    text: `Оцените уровень развития показателя: ${criterion.title}`,
}));