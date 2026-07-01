import { useEffect, useState } from 'react';
import DashboardLayout from '@/layouts/DashboardLayout';
import { PageHeader } from '@/components/PageHeader';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { api } from '@/services/api';
import { Upload } from 'lucide-react';

const StudentHomework = () => {
  const [homework, setHomework] = useState<any[]>([]);
  useEffect(() => { api.getHomework().then(setHomework); }, []);

  return (
    <DashboardLayout>
      <PageHeader title="Homework" description="View and submit your assignments" />
      <div className="space-y-4">
        {homework.map(h => (
          <div key={h.id} className="bg-card rounded-xl shadow-card p-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="font-medium">{h.title}</h3>
                <p className="text-sm text-muted-foreground">Due: {h.dueDate} • Teacher: {h.teacher}</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge className={`border-0 ${h.status === 'pending' ? 'bg-warning/20 text-warning' : h.status === 'submitted' ? 'bg-primary/10 text-primary' : 'bg-emerald-100 text-emerald-700'}`}>
                  {h.status}{h.grade ? ` — ${h.grade}` : ''}
                </Badge>
                {h.status === 'pending' && (
                  <Button size="sm" variant="outline"><Upload className="h-4 w-4 mr-1" /> Upload</Button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default StudentHomework;
