import { AdminLoginForm } from "@/components/AdminLoginForm";

export default function AdminLogin() {
  const handleLogin = () => {
    // Navigate to dashboard - will be implemented with routing
    console.log('Navigating to dashboard');
  };

  return <AdminLoginForm onLogin={handleLogin} />;
}
