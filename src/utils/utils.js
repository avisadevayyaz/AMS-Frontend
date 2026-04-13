import {
    themeQuartz,
    themeBalham,
    themeAlpine,
    themeMaterial,
    colorSchemeDark,
    colorSchemeDarkBlue,
    colorSchemeDarkWarm,
    colorSchemeLight,
    colorSchemeLightCold,
    colorSchemeLightWarm,
    colorSchemeVariable,
    iconSetAlpine,
    iconSetMaterial,
    iconSetQuartzBold,
    iconSetQuartzLight,
    iconSetQuartzRegular,
} from 'ag-grid-community'
import moment from "moment";

export const dashboardRoutes = {
    admin: "/dashboard/admin",
    hr: "/dashboard/hr",
    employee: "/dashboard/employee"
};

export const getSortIndicator = (sortDirection) => {
    if (!sortDirection) {
        return "ri-arrow-up-down-line ms-1 text-muted";
    }
    return sortDirection === 'asc'
        ? "ri-arrow-up-line ms-1 text-primary"
        : "ri-arrow-down-line ms-1 text-primary";
};

export const getFieldSortState = (field, sortFields) => {

    const sortItem = sortFields?.find(sort => sort.sortField === field);
    if (!sortItem) return null;
    return sortItem.sortingOrder;
};


export const handleSort = (field, sortFields, setSortFields) => {
    const existingSortIndex = sortFields.findIndex(sort => sort.sortField === field);

    if (existingSortIndex !== -1) {
        const currentSort = sortFields[existingSortIndex];

        if (currentSort.sortingOrder === 'asc') {
            const updatedSorts = [...sortFields];
            updatedSorts[existingSortIndex] = { ...currentSort, sortingOrder: 'desc' };
            setSortFields(updatedSorts);
        } else {
            const updatedSorts = sortFields.filter((_, index) => index !== existingSortIndex);
            setSortFields(updatedSorts);
        }
    } else {
        setSortFields([...sortFields, { sortField: field, sortingOrder: 'asc' }]);
    }
};

export const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const postDate = new Date(timestamp);
    const difference = now - postDate;

    const seconds = Math.floor(difference / 1000);
    const minutes = Math.floor(difference / (1000 * 60));
    const hours = Math.floor(difference / (1000 * 60 * 60));
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));

    if (seconds < 60 || timestamp == undefined) {
        return "Just now";
    } else if (minutes < 60) {
        return `${minutes} minute${minutes !== 1 ? 's' : ''} ago`;
    } else if (hours < 24) {
        return `${hours} hour${hours !== 1 ? 's' : ''} ago`;
    } else if (days < 7) {
        return `${days} day${days !== 1 ? 's' : ''} ago`;
    } else {
        return postDate.toLocaleDateString(undefined, {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    }
};

export const formatDateFromMonthYear = (month, year) => {
    if (!month || !year) {
        return "N/A";
    }

    const dateString = `${year}-${String(month).padStart(2, '0')}-01`;
    const date = moment.utc(dateString);
    return date.format("MMM DD, YYYY");
};

export const getRelativeTimeFromMonthYear = (month, year) => {
    if (!month || !year) {
        return "";
    }

    const dateString = `${year}-${String(month).padStart(2, '0')}-01`;
    const date = moment.utc(dateString);
    const now = moment.utc();

    const years = now.diff(date, 'years');
    const months = now.diff(date, 'months') % 12;

    const isPast = date.isBefore(now);

    const parts = [];

    if (years !== 0) {
        parts.push(`${Math.abs(years)} year${Math.abs(years) !== 1 ? 's' : ''}`);
    }

    if (months !== 0) {
        parts.push(`${Math.abs(months)} month${Math.abs(months) !== 1 ? 's' : ''}`);
    }

    if (parts.length === 0) {
        return "this month";
    }

    const result = parts.join(', ');
    return isPast ? `${result} ago` : `in ${result}`;
};

export const getWorkExperience = (hireDate) => {
    if (!hireDate) return "N/A";

    const now = new Date();
    const startDate = new Date(hireDate);
    const diffTime = Math.abs(now - startDate);

    const days = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const months = Math.floor(days / 30);
    const years = Math.floor(months / 12);

    if (years > 0) {
        return `${years} year${years !== 1 ? 's' : ''} experience`;
    } else if (months > 0) {
        return `${months} month${months !== 1 ? 's' : ''} experience`;
    } else if (days > 0) {
        return `${days} day${days !== 1 ? 's' : ''} experience`;
    } else {
        return "Less than a day";
    }
};

export const calculateAge = (birthDate) => {
    return moment().diff(moment(birthDate), 'years');
};

export const formatCurrency = (amount) => {
    if (!amount && amount !== 0) return "N/A";
    return new Intl.NumberFormat('en-PK', {
        style: 'currency',
        currency: 'PKR',
        minimumFractionDigits: 0,
    }).format(amount);
};

export const employeeSteps = [
    { num: 1, icon: 'ri-user-line', label: 'Personal' },
    { num: 2, icon: 'ri-briefcase-line', label: 'Employment' },
    { num: 3, icon: 'ri-file-list-line', label: 'Additional' },
    { num: 4, icon: 'ri-checkbox-circle-line', label: 'Review' }
]

export const monthOptions = [
    { id: "1", variant: 'January' },
    { id: "2", variant: 'February' },
    { id: "3", variant: 'March' },
    { id: "4", variant: 'April' },
    { id: "5", variant: 'May' },
    { id: "6", variant: 'June' },
    { id: "7", variant: 'July' },
    { id: "8", variant: 'August' },
    { id: "9", variant: 'September' },
    { id: "10", variant: 'October' },
    { id: "11", variant: 'November' },
    { id: "12", variant: 'December' }
];

export const years = [{ "id": "2025", "variant": "2025" }];

export const statusOrder = ['Present', 'Weekend', 'Holiday', 'Half-Day', 'Late', 'Absent'];




export const baseThemes = [
    // {
    //     id: "themeQuartz", value: themeQuartz.withParams({
    //         wrapperBorder: false,
    //         headerRowBorder: false,
    //         rowBorder: { style: 'dotted', width: 3, color: '#9696C8' },
    //         columnBorder: { style: 'dashed', color: '#9696C8' },
    //     })
    // },
    { id: "themeQuartz", value: themeQuartz },
    { id: "themeBalham", value: themeBalham },
    { id: "themeAlpine", value: themeAlpine },
    { id: "themeMaterial", value: themeMaterial },
];

export const colorSchemes = [
    { id: "(unchanged)", value: null },
    { id: "colorSchemeLight", value: colorSchemeLight },
    { id: "colorSchemeLightCold", value: colorSchemeLightCold },
    { id: "colorSchemeLightWarm", value: colorSchemeLightWarm },
    { id: "colorSchemeDark", value: colorSchemeDark },
    { id: "colorSchemeDarkWarm", value: colorSchemeDarkWarm },
    { id: "colorSchemeVariable", value: colorSchemeVariable },
    { id: "colorSchemeDarkBlue", value: colorSchemeDarkBlue },
];

export const iconSets = [
    { id: "(unchanged)", value: null },
    { id: "iconSetQuartzLight", value: iconSetQuartzLight },
    { id: "iconSetQuartzRegular", value: iconSetQuartzRegular },
    { id: "iconSetQuartzBold", value: iconSetQuartzBold },
    { id: "iconSetAlpine", value: iconSetAlpine },
    { id: "iconSetMaterial", value: iconSetMaterial },
];