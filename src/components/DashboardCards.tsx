import React from 'react';
import { Package, Users, Code, Play, Eye, TrendingUp, Activity, Shield, Zap, Globe } from 'lucide-react';

interface DashboardCard {
  title: string;
  value: string | number;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  color: 'primary' | 'secondary' | 'success' | 'warning' | 'info';
}

interface DashboardCardsProps {
  cards: DashboardCard[];
}

const DashboardCards: React.FC<DashboardCardsProps> = ({ cards }) => {
  const getCardStyles = (color: string) => {
    switch (color) {
      case 'primary':
        return {
          gradient: 'from-primary-500 to-primary-600',
          glow: 'shadow-wells-glow hover:shadow-wells-glow-lg',
          bg: 'bg-primary-50/50 dark:bg-primary-900/20'
        };
      case 'secondary':
        return {
          gradient: 'from-secondary-500 to-secondary-600',
          glow: 'shadow-gold-glow hover:shadow-gold-glow-lg',
          bg: 'bg-secondary-50/50 dark:bg-secondary-900/20'
        };
      case 'success':
        return {
          gradient: 'from-success-500 to-success-600',
          glow: 'shadow-success-glow hover:shadow-success-glow-lg',
          bg: 'bg-success-50/50 dark:bg-success-900/20'
        };
      case 'warning':
        return {
          gradient: 'from-warning-500 to-warning-600',
          glow: 'shadow-warning-glow hover:shadow-warning-glow-lg',
          bg: 'bg-warning-50/50 dark:bg-warning-900/20'
        };
      case 'info':
        return {
          gradient: 'from-accent-500 to-accent-600',
          glow: 'shadow-professional hover:shadow-professional-lg',
          bg: 'bg-accent-50/50 dark:bg-accent-800/20'
        };
      default:
        return {
          gradient: 'from-primary-500 to-primary-600',
          glow: 'shadow-wells-glow hover:shadow-wells-glow-lg',
          bg: 'bg-primary-50/50 dark:bg-primary-900/20'
        };
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
      {cards.map((card, index) => {
        const styles = getCardStyles(card.color);
        const IconComponent = card.icon;
        
        return (
          <div
            key={index}
            className={`professional-card group hover:scale-105 transition-all duration-300 ${styles.glow} animate-in`}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className={`h-14 w-14 bg-gradient-to-br ${styles.gradient} rounded-2xl flex items-center justify-center ${styles.glow} group-hover:scale-110 transition-all duration-300`}>
                  <IconComponent className="h-7 w-7 text-white" />
                </div>
                {card.trend && (
                  <div className={`flex items-center px-2 py-1 rounded-lg text-xs font-semibold ${
                    card.trend.isPositive 
                      ? 'bg-success-100 text-success-700 dark:bg-success-900/30 dark:text-success-400' 
                      : 'bg-error-100 text-error-700 dark:bg-error-900/30 dark:text-error-400'
                  }`}>
                    <TrendingUp className={`h-3 w-3 mr-1 ${card.trend.isPositive ? '' : 'rotate-180'}`} />
                    {card.trend.value}
                  </div>
                )}
              </div>
              
              <div className="space-y-2">
                <h3 className="text-3xl font-bold text-accent-900 dark:text-accent-100 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
                  {card.value}
                </h3>
                <p className="text-sm font-semibold text-accent-700 dark:text-accent-300">
                  {card.title}
                </p>
                <p className="text-xs text-accent-500 leading-relaxed">
                  {card.subtitle}
                </p>
              </div>
            </div>
            
            <div className={`h-1 w-full bg-gradient-to-r ${styles.gradient} rounded-b-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-300`}></div>
          </div>
        );
      })}
    </div>
  );
};

// Predefined card configurations
export const getClientDashboardCards = (
  totalProducts: number,
  assignedProducts: number,
  viewOnlyProducts: number
): DashboardCard[] => [
  {
    title: 'Total Products',
    value: totalProducts,
    subtitle: 'Available API products in the platform',
    icon: Package,
    color: 'primary',
    trend: { value: '+2 this week', isPositive: true }
  },
  {
    title: 'Active Access',
    value: assignedProducts,
    subtitle: 'Products with full API access granted',
    icon: Play,
    color: 'success',
    trend: { value: '+1 new', isPositive: true }
  },
  {
    title: 'View Only',
    value: viewOnlyProducts,
    subtitle: 'Products available for preview only',
    icon: Eye,
    color: 'warning'
  },
  {
    title: 'API Calls',
    value: '12.4K',
    subtitle: 'Total API requests this month',
    icon: Activity,
    color: 'info',
    trend: { value: '+15%', isPositive: true }
  }
];

export const getDeveloperDashboardCards = (
  totalProducts: number,
  totalAPIs: number,
  totalClients: number
): DashboardCard[] => [
  {
    title: 'Products',
    value: totalProducts,
    subtitle: 'API products created and managed',
    icon: Package,
    color: 'primary',
    trend: { value: '+2 this month', isPositive: true }
  },
  {
    title: 'APIs',
    value: totalAPIs,
    subtitle: 'Total API endpoints across all products',
    icon: Code,
    color: 'secondary',
    trend: { value: '+8 new', isPositive: true }
  },
  {
    title: 'Active Clients',
    value: totalClients,
    subtitle: 'Registered clients using your APIs',
    icon: Users,
    color: 'success',
    trend: { value: '+3 this week', isPositive: true }
  },
  {
    title: 'Uptime',
    value: '99.9%',
    subtitle: 'API availability this month',
    icon: Shield,
    color: 'info',
    trend: { value: '100% SLA', isPositive: true }
  }
];

export default DashboardCards;