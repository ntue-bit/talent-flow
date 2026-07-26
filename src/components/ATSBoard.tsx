import { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { useAuth } from '@/hooks/useAuth';

const stages = [
  'Applied',
  'Screening',
  'Interview Scheduled',
  'Offer Extended',
  'Hired',
  'Rejected',
];

export default function ATSBoard() {
  const { user } = useAuth();
  const [applications, setApplications] = useState<any[]>([]);

  useEffect(() => {
    if (!user) return;
    const fetchApps = async () => {
      const { data, error } = await supabase
        .from('applications')
        .select('*')
        .eq('user_id', user.id);
      if (error) throw error;
      setApplications(data || []);
    };
    fetchApps();
  }, [user]);

  const onDragEnd = async (result: any) => {
    if (!result.destination) return;
    const { source, destination, draggableId } = result;
    const app = applications.find((a) => a.id === draggableId);
    if (!app) return;

    const newStage = stages[destination.droppableId];
    if (app.stage === newStage) return;

    // Update DB
    const { error } = await supabase
      .from('applications')
      .update({ stage: newStage })
      .eq('id', app.id);
    if (error) {
      toast({ title: 'Update failed', description: error.message, variant: 'destructive' });
      return;
    }

    // Log history
    await supabase
      .from('application_history')
      .insert({
        application_id: app.id,
        previous_stage: app.stage,
        new_stage: newStage,
        changed_by_user_id: user.id,
      });

    // If moving to Interview Scheduled, trigger email modal (simplified)
    if (newStage === 'Interview Scheduled') {
      toast({
        title: 'Interview scheduled',
        description: 'An email invite will be sent to the candidate.',
      });
    }

    // Refresh list
    setApplications((prev) =>
      prev.map((a) => (a.id === app.id ? { ...a, stage: newStage } : a))
    );
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="flex space-x-4">
        {stages.map((stage) => (
          <Droppable droppableId={stage} key={stage}>
            {(provided) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className="w-1/6 bg-gray-100 rounded-lg p-2"
              >
                <h3 className="text-sm font-semibold mb-2">{stage}</h3>
                {applications
                  .filter((a) => a.stage === stage)
                  .map((app, idx) => (
                    <Draggable draggableId={app.id} index={idx} key={app.id}>
                      {(prov) => (
                        <div
                          ref={prov.innerRef}
                          {...prov.draggableProps}
                          {...prov.dragHandleProps}
                          className="bg-white p-2 rounded mb-1 shadow-sm"
                        >
                          {app.candidate_name}
                        </div>
                      )}
                    </Draggable>
                  ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        ))}
      </div>
    </DragDropContext>
  );
}