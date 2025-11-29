import common from './common';
import localeSettings from './settings';
import sys from './sys';
import dayjsLocale from 'dayjs/locale/ru';

const _Cmodules: any = import.meta.glob('../../components/**/locale/ru-RU.ts', { eager: true });
const _Vmodules: any = import.meta.glob('../../views/**/locale/ru-RU.ts', { eager: true });
let result = {};
Object.keys(_Cmodules).forEach((key) => {
    const defaultModule = _Cmodules[key as any].default;
    if (!defaultModule) return;
    result = { ...result, ...defaultModule };
});
Object.keys(_Vmodules).forEach((key) => {
    const defaultModule = _Vmodules[key as any].default;
    if (!defaultModule) return;
    result = { ...result, ...defaultModule };
});
export default {
    message: {
        'menu.workbench': 'Главная',
        'menu.settings': 'Система',
        'menu.collapsedSettings': 'Система',
        'menu.settings.org': 'Организация',
        'menu.settings.permission': 'Роли и права',
        'menu.settings.moduleSetting': 'Настройки модулей',
        'menu.opportunity': 'Сделки',
        'menu.quotation': 'Коммерческие предложения',
        'menu.collapsedOpportunity': 'Сделки',
        'menu.collapsedProduct': 'Продукты',
        'menu.clue': 'Лиды',
        'menu.customer': 'Клиенты',
        'menu.contact': 'Контакты',
        'menu.dashboard': 'Панели управления',
        'menu.agent': 'Агенты',
        'menu.settings.businessSetting': 'Настройки предприятия',
        'menu.settings.license': 'Лицензия',
        'menu.settings.messageSetting': 'Настройки сообщений',
        'menu.settings.log': 'Системные журналы',
        'navbar.action.locale': 'Переключить на русский',
        ...sys,
        ...localeSettings,
        ...result,
        ...common,
    },
    dayjsLocale,
    dayjsLocaleName: 'ru-RU',
};
