export const dashboardConfig = {
  totalUsers: {
    icon: 'people-fill',
    color: 'primary',
    title: 'Total Users'
  },
  activeUsers: {
    icon: 'person-check-fill',
    color: 'success',
    title: 'Active Users Monthly'
  },
  totalTones: {
    icon: 'chat-dots-fill',
    color: 'info',
    title: 'Total Tones'
  },
  pointsInCirculation: {
    icon: 'coin',
    color: 'warning',
    title: 'Points in Circulation'
  },
  revenue: {
    icon: 'cash-coin',
    color: 'success',
    title: 'Revenue'
  },
  burn: {
    icon: 'cash-coin',
    color: 'danger',
    title: 'Burn Points'
  },
  onlineUsersToday: {
    icon: 'wifi',
    color: 'primary',
    title: 'Online Users Today'
  }
};

export const getTrendFromChange = (change) => {
  if (change === -200) return 'no';
  if (change > 0) return 'up';
  if (change < 0) return 'down';

  return 'stable';
};

export const transformBackendData = (backendData) => {
  const transformedData = [];

  Object.keys(backendData).forEach(key => {
    const config = dashboardConfig[key];
    if (config) {
      const data = backendData[key];
      transformedData.push({
        key: key,
        title: config.title,
        count: data.value,
        growth: Math.abs(data.change),
        trend: getTrendFromChange(data.change),
        icon: config.icon,
        color: config.color
      });
    }
  });

  return transformedData;
};

export const transformActivityData = (backendActivities) => {

  return backendActivities.map(activity => ({
    id: activity.id,
    type: activity.type,
    time: activity.time,
    title: activity.title,
    createdAt: activity.createdAt,
    description: activity.description,
    icon: getActivityIcon(activity.type),
    color: getActivityColor(activity.type)
  }));
};

export const getActivityColor = (type) => {
  const colorMap = {
    'user_registration': 'success',
    'user_login': 'info',
    'chat_service_created': 'primary',
    'service_created': 'primary',
    'payment': 'success',
    'report': 'warning',
    'verification': 'success'
  };
  return colorMap[type] || 'primary';
};

export const getActivityIcon = (type) => {
  const iconMap = {
    'user_registration': 'people-fill',
    'user_login': 'box-arrow-in-right',
    'chat_service_created': 'chat-fill',
    'service_created': 'chat-fill',
    'payment': 'credit-card',
    'report': 'file-earmark-text',
    'verification': 'check-circle'
  };
  return iconMap[type] || 'activity';
};

export const navigationActions = [
  {
    id: 1,
    title: 'User Management',
    description: 'Ban/Unban, delete users, profiles details',
    icon: 'people-fill',
    color: 'primary',
    route: '/users/list'
  },
  {
    id: 2,
    title: 'Preferences',
    description: 'Change preferences',
    icon: 'gear',
    color: 'info',
    route: '/preferences/gender/'
  },
  {
    id: 3,
    title: 'Announcement',
    description: 'Broadcast message to users',
    icon: 'megaphone',
    color: 'warning',
    route: '/announcements/manage/'
  },
  {
    id: 4,
    title: 'OnBoarding',
    description: 'Manage user onboarding screens',
    icon: 'person-check',
    color: 'success',
    route: '/onboarding/manage/'
  },
  {
    id: 5,
    title: 'Reports',
    description: 'View reports and generate reports',
    icon: 'graph-up',
    color: 'danger',
    route: '/settings/reports/'
  },
  {
    id: 6,
    title: 'Settings',
    description: 'Configure system settings',
    icon: 'sliders',
    color: 'secondary',
    route: '/settings/email-sms/'
  }
];

export const getIconClass = (icon) => {
  return `bi bi-${icon}`;
};

export const getIconColor = (color) => {
  const colorMap = {
    secondary: 'text-secondary',
    primary: 'text-primary',
    success: 'text-success',
    warning: 'text-warning',
    danger: 'text-danger',
    info: 'text-info',
  };
  return colorMap[color] || 'text-primary';
};

export const getTrendIcon = (trend) => {
  switch (trend) {
    case 'up':
      return '↗';
    case 'down':
      return '↘';
    case 'stable':
      return '→';
    default:
      return '→';
  }
};

export const getTrendColor = (trend) => {
  switch (trend) {
    case 'up':
      return 'text-success';
    case 'down':
      return 'text-danger';
    case 'stable':
      return 'text-muted';
    default:
      return 'text-muted';
  }
};

export const formatCount = (num) => {
  if (num === 0) return '0';
  if (num < 1000) return num?.toString();
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';

  return num?.toString();
};

export const filters = [
  { id: 'all', label: 'All Activities', icon: 'activity' },
  { id: 'user_registration', label: 'Registrations', icon: 'people-fill' },
  { id: 'chat_service_created', label: 'Chat Services', icon: 'chat-fill' },
  { id: 'user_login', label: 'Logins', icon: 'box-arrow-in-right' },
  { id: 'report', label: 'Reports', icon: 'file-earmark-text' },
  { id: 'payment_initiated', label: 'Payments', icon: 'credit-card' },
  { id: 'payment_received', label: 'Chat Service Payments', icon: 'check-circle' },
];
