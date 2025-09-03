import styles from './dashboard.module.css';

export default function DashboardLayout({ children }) {
  return (
    <div className={styles.dashboardContainer}>
      {/* Dashboard-specific header or navigation can go here */}
      <div className={styles.dashboardContent}>
        {children}
      </div>
    </div>
  );
}