import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, LogIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useApp } from '@/context/AppContext';
import { useToast } from '@/hooks/use-toast';
import { useLang } from '@/i18n/LanguageContext';

const AdminLogin: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const { loginAdmin } = useApp();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { t } = useLang();

  const [submitting, setSubmitting] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const ok = await loginAdmin(username, password);
    setSubmitting(false);
    if (ok) {
      toast({ title: t('sa.welcome') });
      navigate('/admin');
    } else {
      toast({ title: t('login.failed'), variant: 'destructive' });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 p-4">
      <Card className="w-full max-w-md shadow-card">
        <CardHeader className="text-center">
          <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-4">
            <Shield className="w-8 h-8 text-primary-foreground" />
          </div>
          <CardTitle className="text-2xl">{t('nav.adminLogin')}</CardTitle>
          <p className="text-sm text-muted-foreground">{t('login.subtitle')}</p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground">{t('login.username')}</label>
              <Input value={username} onChange={e => setUsername(e.target.value)} placeholder={t('login.username')} className="mt-1" />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground">{t('login.password')}</label>
              <Input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder={t('login.password')} className="mt-1" />
            </div>
            <Button type="submit" disabled={submitting} className="w-full bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
              <LogIn className="w-4 h-4" /> {t('login.submit')}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminLogin;
