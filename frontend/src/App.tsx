import { useState, useEffect } from 'react';
import api from './api/axios';
import type { WorkEntry, WorkType } from './types';
import WorkEntryList from './components/WorkEntryList';
import WorkEntryForm from './components/WorkEntryForm';
import { PlusCircle, HardHat, Info } from 'lucide-react';

function App() {
  const [entries, setEntries] = useState<WorkEntry[]>([]);
  const [workTypes, setWorkTypes] = useState<WorkType[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingEntry, setEditingEntry] = useState<WorkEntry | null>(null);
  const [sortConfig, setSortConfig] = useState({ key: 'date', order: 'desc' });
  const [loading, setLoading] = useState(true);

  const fetchEntries = async () => {
    try {
      const response = await api.get('/work-entries', {
        params: {
          sort_by: sortConfig.key,
          sort_order: sortConfig.order,
        },
      });
      setEntries(response.data);
    } catch (error) {
      console.error('Error fetching entries:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchWorkTypes = async () => {
    try {
      const response = await api.get('/work-types');
      setWorkTypes(response.data);
    } catch (error) {
      console.error('Error fetching work types:', error);
    }
  };

  useEffect(() => {
    fetchEntries();
    fetchWorkTypes();
  }, [sortConfig]);

  const handleDelete = async (id: number) => {
    if (window.confirm('Вы уверены, что хотите удалить эту запись?')) {
      try {
        await api.delete(`/work-entries/${id}`);
        fetchEntries();
      } catch (error) {
        console.error('Error deleting entry:', error);
      }
    }
  };

  const handleEdit = (entry: WorkEntry) => {
    setEditingEntry(entry);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (data: Partial<WorkEntry>) => {
    try {
      if (editingEntry) {
        await api.put(`/work-entries/${editingEntry.id}`, data);
      } else {
        await api.post('/work-entries', data);
      }
      setShowForm(false);
      setEditingEntry(null);
      fetchEntries();
    } catch (error) {
      console.error('Error saving entry:', error);
      alert('Ошибка при сохранении записи. Проверьте правильность заполнения полей.');
    }
  };

  const handleSort = (key: string) => {
    setSortConfig((prev) => ({
      key,
      order: prev.key === key && prev.order === 'asc' ? 'desc' : 'asc',
    }));
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-600 p-2 rounded-lg shadow-blue-500/20 shadow-lg">
                <HardHat className="text-white" size={24} />
              </div>
              <h1 className="text-xl font-extrabold tracking-tight text-slate-800">
                Строй<span className="text-blue-600">Журнал</span>
              </h1>
            </div>

            {!showForm && (
              <button
                onClick={() => setShowForm(true)}
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-lg shadow-blue-500/25 transition-all hover:-translate-y-0.5 active:translate-y-0 active:scale-95 group"
              >
                <PlusCircle size={20} className="mr-2 group-hover:rotate-90 transition-transform duration-300" />
                Добавить запись
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-black text-slate-900">Журнал выполненных работ</h2>
            <p className="text-slate-500 mt-1">Учет ежедневной активности на строительном объекте</p>
          </div>

          <div className="flex items-center px-4 py-2 bg-blue-50 border border-blue-100 rounded-xl text-blue-700 text-sm">
            <Info size={16} className="mr-2 flex-shrink-0" />
            Всего записей: <span className="font-bold ml-1">{entries.length}</span>
          </div>
        </div>

        {showForm && (
          <WorkEntryForm
            workTypes={workTypes}
            onSubmit={handleSubmit}
            initialData={editingEntry}
            onCancel={() => {
              setShowForm(false);
              setEditingEntry(null);
            }}
          />
        )}

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent"></div>
          </div>
        ) : (
          <WorkEntryList
            entries={entries}
            onDelete={handleDelete}
            onEdit={handleEdit}
            onSort={handleSort}
          />
        )}
      </main>

      <footer className="max-w-6xl mx-auto py-12 px-4 border-t border-slate-200 mt-12 text-center text-slate-400 text-sm">
        <p>© {new Date().getFullYear()} СтройЖурнал. Внутренняя система управления объектом.</p>
      </footer>
    </div>
  );
}

export default App;
