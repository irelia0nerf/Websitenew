import React, { useId } from 'react';
import { FiCheckCircle, FiAlertTriangle, FiXOctagon } from 'react-icons/fi';

// Define the possible variants for the badge
type BadgeVariant = 'success' | 'warning' | 'critical';

/**
 * @interface AuditTrailBadgeProps
 * @description Props for the AuditTrailBadge component.
 */
interface AuditTrailBadgeProps {
  /**
   * The visual variant of the badge, indicating the status.
   * - `success`: Indicates a positive, verified, or successful state.
   * - `warning`: Indicates a potential issue or a state that requires attention.
   * - `critical`: Indicates a failure, error, or critical alert.
   */
  variant: BadgeVariant;
  /**
   * Optional additional CSS classes to apply to the component's wrapper.
   */
  className?: string;
}

/**
 * A component to display a visual seal indicating the auditability status of an operation.
 * It includes an accessible tooltip with detailed information for each variant.
 */
const AuditTrailBadge: React.FC<AuditTrailBadgeProps> = ({
  variant,
  className = '',
}) => {
  // useId hook generates a unique ID for connecting the badge to its tooltip for accessibility.
  const tooltipId = useId();

  // Configuration object to map variants to their specific styles, icons, and text.
  const variantConfig = {
    success: {
      Icon: FiCheckCircle,
      colors: {
        bg: 'bg-green-500/10',
        text: 'text-green-400',
        border: 'border-green-500/20',
        icon: 'text-green-400',
      },
      labelText:
        'Audit Status: Success. Verified by FoundLab auditable infrastructure.',
      tooltipText:
        "Operation successfully verified and recorded in the Veritas Protocol's immutable audit trail. DecisionID generated.",
    },
    warning: {
      Icon: FiAlertTriangle,
      colors: {
        bg: 'bg-yellow-500/10',
        text: 'text-yellow-400',
        border: 'border-yellow-500/20',
        icon: 'text-yellow-400',
      },
      labelText:
        'Audit Status: Warning. Please review. Powered by FoundLab auditable infrastructure.',
      tooltipText:
        'Operation recorded, but anomalies were detected. Data integrity may be compromised. Manual review is recommended.',
    },
    critical: {
      Icon: FiXOctagon,
      colors: {
        bg: 'bg-red-500/10',
        text: 'text-red-400',
        border: 'border-red-500/20',
        icon: 'text-red-400',
      },
      labelText:
        'Audit Status: Critical Failure. Action required. Powered by FoundLab auditable infrastructure.',
      tooltipText:
        'Critical failure during operation logging. The action was not completed and does not have a valid audit trail. Immediate action is required.',
    },
  };

  const { Icon, colors, labelText, tooltipText } = variantConfig[variant];

  return (
    <div className={`relative group inline-block ${className}`}>
      <div
        className={`
          inline-flex items-center gap-2 sm:gap-3 px-3 py-1.5 sm:px-4 sm:py-2 
          rounded-full border text-xs sm:text-sm font-semibold 
          transition-all duration-300
          ${colors.bg} ${colors.text} ${colors.border}
        `}
        role="status"
        aria-label={labelText}
        aria-describedby={tooltipId}
      >
        <Icon
          className={`h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0 ${colors.icon}`}
          aria-hidden="true"
        />
        <span className="hidden sm:inline whitespace-nowrap">
          Infraestrutura Auditável
        </span>
        <span className="sm:hidden whitespace-nowrap">Auditável</span>
        <span className="hidden sm:inline opacity-60">—</span>
        <span className="font-bold opacity-90 whitespace-nowrap">FoundLab</span>
      </div>
      <div
        id={tooltipId}
        role="tooltip"
        className={`
          absolute bottom-full left-1/2 -translate-x-1/2 mb-2
          w-64 p-3 text-xs text-center
          text-[var(--text-primary)] rounded-md shadow-lg 
          glass-effect border border-[var(--glass-border)]
          opacity-0 group-hover:opacity-100 group-focus-within:opacity-100
          transition-opacity duration-300 pointer-events-none z-10
        `}
      >
        {tooltipText}
      </div>
    </div>
  );
};

export default AuditTrailBadge;

/*
// --- USAGE EXAMPLE ---
//
// You can use the AuditTrailBadge component by importing it and providing a variant.
// The component is focusable to allow keyboard users to trigger the tooltip.
//
// import AuditTrailBadge from './components/AuditTrailBadge';
//
// const MyComponent = () => (
//   <div className="flex flex-col items-start space-y-8 p-8">
//     <AuditTrailBadge variant="success" />
//     <AuditTrailBadge variant="warning" />
//     <AuditTrailBadge variant="critical" />
//   </div>
// );
//
*/
