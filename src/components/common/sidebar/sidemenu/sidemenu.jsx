export const MENUITEMS = [
  {
    menutitle: "Dashboard",
    Items: [
      {
        icon: <i className="side-menu__icon bx bx-home"></i>,
        type: "sub",
        Name: "",
        active: false,
        selected: false,
        title: "Dashboard",
        roles: ["admin", "hr", "employee"],
        badge: "",
        class: "badge bg-warning-transparent ms-2",
        children: [
          {
            path: `${import.meta.env.BASE_URL}dashboard/admin`,
            type: "link",
            active: false,
            selected: false,
            title: "Admin Dashboard",
            roles: ["admin"],
          },
          {
            path: `${import.meta.env.BASE_URL}dashboard/hr`,
            type: "link",
            active: false,
            selected: false,
            title: "HR Dashboard",
            roles: ["hr"],
          },
          {
            path: `${import.meta.env.BASE_URL}dashboard/employee`,
            type: "link",
            active: false,
            selected: false,
            title: "Employee Dashboard",
            roles: ["employee"],
          },
        ],
      },
    ],
  },

  {
    menutitle: "Employee Management",
    Items: [
      {
        icon: <i className="side-menu__icon bi bi-people-fill"></i>,
        type: "sub",
        Name: "",
        active: false,
        selected: false,
        title: "Employees",
        roles: ["admin", "hr"],
        badge: "",
        class: "badge bg-warning-transparent ms-2",
        children: [
          {
            path: `${import.meta.env.BASE_URL}employees/list`,
            type: "link",
            active: false,
            selected: false,
            title: "Manage Employees",
            roles: ["admin", "hr"],
          },
          {
            path: `${import.meta.env.BASE_URL}employees/suspended`,
            type: "link",
            active: false,
            selected: false,
            title: "Suspended Employees",
            roles: ["admin", "hr"],
          },
          {
            path: `${import.meta.env.BASE_URL}employees/add`,
            type: "link",
            active: false,
            selected: false,
            title: "Add Employee",
            roles: ["admin", "hr"],
          },
        ],
      },
    ],
  },

  {
    menutitle: "Department Management",
    Items: [
      {
        icon: <i className="side-menu__icon bi bi-boxes"></i>,
        type: "sub",
        Name: "",
        active: false,
        selected: false,
        title: "Departments",
        roles: ["admin", "hr"],
        badge: "",
        class: "badge bg-warning-transparent ms-2",
        children: [
          {
            path: `${import.meta.env.BASE_URL}departments/list`,
            type: "link",
            active: false,
            selected: false,
            title: "Manage Departments",
            roles: ["admin", "hr"],
          },
        ],
      },
    ],
  },

  {
    menutitle: "Attendance Management",
    Items: [
      {
        icon: <i className="side-menu__icon bi bi-person-bounding-box"></i>,
        type: "sub",
        Name: "",
        active: false,
        selected: false,
        title: "Attendance",
        roles: ["hr", "employee"],
        badge: "",
        class: "badge bg-warning-transparent ms-2",
        children: [
          {
            path: `${import.meta.env.BASE_URL}attendance/mark`,
            type: "link",
            active: false,
            selected: false,
            title: "Mark Attendance",
            roles: ["hr", "employee"],
          },
          {
            path: `${import.meta.env.BASE_URL}attendance/list`,
            type: "link",
            active: false,
            selected: false,
            title: "Attendance Records",
            roles: ["hr", "employee"],
          },
          // { path: `${import.meta.env.BASE_URL}attendance/reports`, type: 'link', active: false, selected: false, title: 'Attendance Reports', roles: ['admin', 'hr', 'employee'] },
        ],
      },
    ],
  },

  {
    menutitle: "Device Attendance",
    Items: [
      {
        icon: <i className="side-menu__icon bi bi-device-hdd"></i>,
        type: "sub",
        Name: "",
        active: false,
        selected: false,
        title: "Device Attendance",
        roles: ["admin", "hr"],
        badge: "",
        class: "badge bg-warning-transparent ms-2",
        children: [
          {
            path: `${import.meta.env.BASE_URL}device/attendance/summary`,
            type: "link",
            active: false,
            selected: false,
            title: "Device Attendance Summary",
            roles: ["admin", "hr"],
          },
          {
            path: `${import.meta.env.BASE_URL}device/attendance/reports`,
            type: "link",
            active: false,
            selected: false,
            title: "Device Attendance Reports",
            roles: ["admin", "hr"],
          },
        ],
      },
    ],
  },

  {
    menutitle: "Payroll",
    Items: [
      {
        icon: <i className="side-menu__icon bi bi-credit-card mb-2"></i>,

        type: "sub",
        Name: "",
        active: false,
        selected: false,
        title: "Payroll Management",
        roles: ["admin", "hr"],
        badge: "",
        class: "badge bg-warning-transparent ms-2",
        children: [
          {
            path: `${import.meta.env.BASE_URL}payroll/manage`,
            type: "link",
            active: false,
            selected: false,
            title: "Manage Payroll",
            roles: ["admin", "hr"],
          },
        ],
      },
    ],
  },

  {
    menutitle: "Salary",
    Items: [
      {
        icon: <i className="side-menu__icon bi bi-currency-dollar"></i>,
        type: "sub",
        Name: "",
        active: false,
        selected: false,
        title: "Salary",
        roles: ["admin", "hr", "employee"],
        badge: "",
        class: "badge bg-warning-transparent ms-2",
        children: [
          {
            path: `${import.meta.env.BASE_URL}salary/create`,
            type: "link",
            active: false,
            selected: false,
            title: "Create Salary",
            roles: ["admin", "hr"],
          },
          {
            path: `${import.meta.env.BASE_URL}salary/get`,
            type: "link",
            active: false,
            selected: false,
            title: "Manage Salary",
            roles: ["admin", "hr"],
          },
          {
            path: `${import.meta.env.BASE_URL}salary/increment`,
            type: "link",
            active: false,
            selected: false,
            title: "Manage Increment",
            roles: ["admin"],
          },
          {
            path: `${import.meta.env.BASE_URL}increments/details`,
            type: "link",
            active: false,
            selected: false,
            title: "Increment Details",
            roles: ["employee"],
          },
          // { path: `${import.meta.env.BASE_URL}salary/deduction`, type: 'link', active: false, selected: false, title: 'Manage deduction', roles: ['admin', 'hr', 'employee'] },
        ],
      },
    ],
  },

  {
    menutitle: "Bonus Pool",
    Items: [
      {
        icon: <i className="side-menu__icon bi bi-currency-dollar"></i>,
        type: "sub",
        Name: "",
        active: false,
        selected: false,
        title: "Bonus Pool",
        roles: ["admin", "hr"],
        badge: "",
        class: "badge bg-warning-transparent ms-2",
        children: [
          {
            path: `${import.meta.env.BASE_URL}bonus/manage`,
            type: "link",
            active: false,
            selected: false,
            title: "Manage Bonus",
            roles: ["admin", "hr"],
          },
           {
            path: `${import.meta.env.BASE_URL}bonus/history`,
            type: "link",
            active: false,
            selected: false,
            title: "Bonus History",
            roles: ["admin", "hr"],
          },
          {
            path: `${import.meta.env.BASE_URL}bonus/details`,
            type: "link",
            active: false,
            selected: false,
            title: "Bonus Details",
            roles: ["hr", "employee"],
          },
        ],
      },
    ],
  },

  {
    menutitle: "Leave Management",
    Items: [
      {
        icon: <i className="side-menu__icon bi bi-calendar-x"></i>,
        type: "sub",
        Name: "",
        active: false,
        selected: false,
        title: "Leaves",
        roles: ["admin", "hr", "employee"],
        badge: "",
        class: "badge bg-warning-transparent ms-2",
        children: [
          {
            path: `${import.meta.env.BASE_URL}leaves/request`,
            type: "link",
            active: false,
            selected: false,
            title: "Request Leave",
            roles: ["admin", "hr", "employee"],
          },
          {
            path: `${import.meta.env.BASE_URL}leaves/manage`,
            type: "link",
            active: false,
            selected: false,
            title: "Manage Leaves",
            roles: ["admin", "hr"],
          },
          {
            path: `${import.meta.env.BASE_URL}leaves/history`,
            type: "link",
            active: false,
            selected: false,
            title: "Leave History",
            roles: ["hr", "employee"],
          },
        ],
      },
    ],
  },

  {
    menutitle: "Holidays",
    Items: [
      {
        icon: <i className="side-menu__icon bi bi-emoji-laughing-fill"></i>,
        type: "sub",
        Name: "",
        active: false,
        selected: false,
        title: "Holidays",
        roles: ["admin", "hr", "employee"],
        badge: "",
        class: "badge bg-warning-transparent ms-2",
        children: [
          {
            path: `${import.meta.env.BASE_URL}holidays/list`,
            type: "link",
            active: false,
            selected: false,
            title: "Manage Holidays",
            roles: ["admin", "hr"],
          },
          {
            path: `${import.meta.env.BASE_URL}upcoming-holidays/list`,
            type: "link",
            active: false,
            selected: false,
            title: "Upcoming Holidays",
            roles: ["employee"],
          },
          {
            path: `${import.meta.env.BASE_URL}holidays/add`,
            type: "link",
            active: false,
            selected: false,
            title: "Add Holiday",
            roles: ["admin", "hr"],
          },
        ],
      },
    ],
  },

  // {
  //   menutitle: 'Loan Management',
  //   Items: [
  //     {
  //       icon: (<i className="side-menu__icon bi bi-cash"></i>),
  //       type: 'sub',
  //       Name: '',
  //       active: false,
  //       selected: false,
  //       title: 'Loans',
  //       roles: ['admin', 'hr', 'employee'],
  //       badge: '',
  //       class: 'badge bg-warning-transparent ms-2',
  //       children: [
  //         { path: `${import.meta.env.BASE_URL}loans/request`, type: 'link', active: false, selected: false, title: 'Request Loan', roles: ['admin', 'hr', 'employee'] },
  //         { path: `${import.meta.env.BASE_URL}loans/manage`, type: 'link', active: false, selected: false, title: 'Manage Loans', roles: ['admin', 'hr'] },
  //         { path: `${import.meta.env.BASE_URL}loans/history`, type: 'link', active: false, selected: false, title: 'Loan History', roles: ['admin', 'hr', 'employee'] },
  //       ]
  //     }
  //   ]
  // },

  // {
  //   menutitle: 'Payments',
  //   Items: [
  //     {
  //       icon: (<i className="side-menu__icon bi bi-wallet"></i>),
  //       type: 'sub',
  //       Name: '',
  //       active: false,
  //       selected: false,
  //       title: 'Payments',
  //       roles: ['admin', 'hr'],
  //       badge: '',
  //       class: 'badge bg-warning-transparent ms-2',
  //       children: [
  //         { path: `${import.meta.env.BASE_URL}payments/manage`, type: 'link', active: false, selected: false, title: 'Manage Payments', roles: ['admin', 'hr', 'employee'] },
  //         { path: `${import.meta.env.BASE_URL}payments/plans`, type: 'link', active: false, selected: false, title: 'Payment Plans', roles: ['admin', 'hr', 'employee'] },

  //       ]
  //     }
  //   ]
  // },

  // {
  //   menutitle: 'Reports',
  //   Items: [
  //     {
  //       icon: (<i className="side-menu__icon bi bi-graph-up"></i>),
  //       type: 'sub',
  //       Name: '',
  //       active: false,
  //       selected: false,
  //       title: 'Reports',
  //       roles: ['admin', 'hr'],
  //       badge: '',
  //       class: 'badge bg-warning-transparent ms-2',
  //       children: [
  //         { path: `${import.meta.env.BASE_URL}reports/attendance`, type: 'link', active: false, selected: false, title: 'Attendance Reports', roles: ['admin', 'hr', 'employee'] },
  //         { path: `${import.meta.env.BASE_URL}reports/leaves`, type: 'link', active: false, selected: false, title: 'Leave Reports', roles: ['admin', 'hr', 'employee'] },
  //         { path: `${import.meta.env.BASE_URL}reports/employees`, type: 'link', active: false, selected: false, title: 'Employee Reports', roles: ['admin', 'hr', 'employee'] },
  //       ]
  //     }
  //   ]
  // },

  {
    menutitle: "Settings",
    Items: [
      {
        icon: <i className="side-menu__icon bi bi-gear-wide-connected"></i>,
        type: "sub",
        Name: "",
        active: false,
        selected: false,
        title: "Settings",
        roles: ["admin", "hr", "employee"],
        badge: "",
        class: "badge bg-warning-transparent ms-2",
        children: [
          {
            type: "sub",
            title: "Company Settings",
            active: false,
            selected: false,
            roles: ["admin", "hr"],
            children: [
              {
                path: `${
                  import.meta.env.BASE_URL
                }settings/company/company-details`,
                type: "link",
                title: "Company Details",
                active: false,
                selected: false,
                roles: ["admin", "hr"],
              },
              {
                path: `${
                  import.meta.env.BASE_URL
                }settings/company/working-hours`,
                type: "link",
                title: "Working Hours",
                active: false,
                selected: false,
                roles: ["admin", "hr"],
              },
              {
                path: `${
                  import.meta.env.BASE_URL
                }settings/company/leave-policy`,
                type: "link",
                title: "Leave Policy",
                active: false,
                selected: false,
                roles: ["admin", "hr"],
              },
              {
                path: `${
                  import.meta.env.BASE_URL
                }settings/company/attendance-policy`,
                type: "link",
                title: "Attendance Policy",
                active: false,
                selected: false,
                roles: ["admin", "hr"],
              },
              {
                path: `${import.meta.env.BASE_URL}settings/company/loan-policy`,
                type: "link",
                title: "Loan Policy",
                active: false,
                selected: false,
                roles: ["admin", "hr"],
              },
              {
                path: `${
                  import.meta.env.BASE_URL
                }settings/company/notification-settings`,
                type: "link",
                title: "Notification Settings",
                active: false,
                selected: false,
                roles: ["admin", "hr"],
              },
              {
                path: `${
                  import.meta.env.BASE_URL
                }settings/company/system-settings`,
                type: "link",
                title: "System Settings",
                active: false,
                selected: false,
                roles: ["admin", "hr"],
              },
            ],
          },

          {
            path: `${import.meta.env.BASE_URL}settings/profile`,
            type: "link",
            active: false,
            selected: false,
            title: "Profile Settings",
            roles: ["admin", "hr", "employee"],
          },
          // { path: `${import.meta.env.BASE_URL}settings/restrictions`, type: 'link', active: false, selected: false, title: 'Restrictions', roles: ['admin', 'hr', 'employee'] },
        ],
      },
    ],
  },
];
