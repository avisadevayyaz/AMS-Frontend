import DeviceAttendanceReportsScreen from '../../../../components/screens/HomeScreens/DeviceAttendanceScreen/DeviceAttendanceReportsScreen/DeviceAttendanceReportsScreen';
import { selectMonthlyEmployee, selectMonthlyEmployeeLoader } from '../../../../selectors/selectors';
import { baseThemes, colorSchemes, iconSets, monthOptions, years } from '../../../../utils/utils';
import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getMonthlyEmployee, setSelectedMonth, setSelectedYear } from '../redux/action';

const DeviceAttendanceReports = () => {
    const [selectedMonth, setSelectedMonthState] = useState(monthOptions[new Date().getMonth()]);
    const [selectedYear, setSelectedYearState] = useState(years[0]);

    const monthlyEmployeeLoader = useSelector(selectMonthlyEmployeeLoader);
    const monthlyEmployee = useSelector(selectMonthlyEmployee);

    const [colorScheme, setColorScheme] = useState(colorSchemes[0]);
    const [baseTheme, setBaseTheme] = useState(baseThemes[0]);
    const [iconSet, setIconSet] = useState(iconSets[3]);

    const monthlySummary = monthlyEmployee?.summary;

    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(setSelectedMonth(selectedMonth));
        dispatch(setSelectedYear(selectedYear));

        const payload = {
            year: Number(selectedYear.id),
            month: Number(selectedMonth.id),
            limit: 10,
            page: 1,
        };
        dispatch(getMonthlyEmployee(payload));
    }, [dispatch, selectedMonth, selectedYear]);

    const theme = useMemo(() => {
        let theme = baseTheme.value;
        if (colorScheme.value) theme = theme.withPart(colorScheme.value);
        if (iconSet.value) theme = theme.withPart(iconSet.value);
        return theme;
    }, [baseTheme, colorScheme, iconSet]);

    return (
        <DeviceAttendanceReportsScreen
            monthlyEmployeeLoader={monthlyEmployeeLoader}
            monthlyEmployee={monthlyEmployee}
            onMonthChange={setSelectedMonthState}
            onYearChange={setSelectedYearState}
            selectedMonth={selectedMonth}
            selectedYear={selectedYear}
            monthlySummary={monthlySummary}
            setColorScheme={setColorScheme}
            setBaseTheme={setBaseTheme}
            setIconSet={setIconSet}
            monthOptions={monthOptions}
            yearOptions={years}
            colorSchemes={colorSchemes}
            baseThemes={baseThemes}
            iconSets={iconSets}
            colorScheme={colorScheme}
            baseTheme={baseTheme}
            iconSet={iconSet}
            theme={theme}
        />
    );
};

export default DeviceAttendanceReports;
