import { createClient } from '@/utils/supabase/server';

export interface StudentRecord {
  id?: string;
  name: string;
  school: string;
  grade: string;
  timestamp?: string;
  avatar: {
    body: string;
    color: string;
    item: string;
    imageUrl?: string;
  };
  answers: any;
  metrics: any;
  aiReport: any;
}

export async function getStudents(): Promise<StudentRecord[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from('students')
    .select('*')
    .order('timestamp', { ascending: false });

  if (error) {
    console.error('Error fetching students from Supabase:', error);
    return [];
  }

  // Map snake_case to camelCase
  return data.map((s: any) => ({
    id: s.id,
    name: s.name,
    school: s.school,
    grade: s.grade,
    timestamp: s.timestamp,
    avatar: s.avatar,
    answers: s.answers,
    metrics: s.metrics,
    aiReport: s.ai_report,
  }));
}

export async function saveStudent(student: StudentRecord): Promise<StudentRecord> {
  const supabase = createClient();
  
  const payload = {
    name: student.name,
    school: student.school,
    grade: student.grade,
    avatar: student.avatar,
    answers: student.answers,
    metrics: student.metrics,
    ai_report: student.aiReport,
  };

  const { data, error } = await supabase
    .from('students')
    .insert([payload])
    .select()
    .single();

  if (error) {
    console.error('Error inserting student to Supabase:', error);
    throw new Error('Database insert failed');
  }

  return {
    ...student,
    id: data.id,
    timestamp: data.timestamp,
  };
}

export async function deleteStudent(id: string): Promise<boolean> {
  const supabase = createClient();
  const { error } = await supabase
    .from('students')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting student from Supabase:', error);
    return false;
  }
  return true;
}

export async function clearDatabase(): Promise<boolean> {
  const supabase = createClient();
  // Using eq('id', id) is required, but deleting all requires a trick or TRUNCATE via RPC.
  // For safety and simplicity, we'll delete where id is not null.
  const { error } = await supabase
    .from('students')
    .delete()
    .not('id', 'is', null);
    
  if (error) {
    console.error('Error clearing database:', error);
    return false;
  }
  return true;
}
