import React, { useState, useEffect } from 'react';
import type { WorkEntry, WorkType } from '../types';
import { Save, X, Calendar, User, Package, Hash } from 'lucide-react';

interface Props {
  workTypes: WorkType[];
  onSubmit: (data: Partial<WorkEntry>) => void;
  initialData?: WorkEntry | null;
  onCancel: () => void;
}

const WorkEntryForm: React.FC<Props> = ({ workTypes, onSubmit, initialData, onCancel }) => {
  const [formData, setFormData] = useState<Partial<WorkEntry>>({
    date: new Date().toISOString().split('T')[0],
    work_type_id: undefined,
    volume: undefined,
    unit: 'м²',
    worker_name: '',
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        ...initialData,
        date: initialData.date.split(' ')[0],
      });
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden mb-8 animate-in fade-in slide-in-from-top-4 duration-300">
      <div className="bg-gray-50/50 px-8 py-4 border-b border-gray-100 flex justify-between items-center">
        <h2 className="text-xl font-bold text-gray-800 flex items-center">
          {initialData ? (
            <>
              <Package className="mr-2 text-blue-600" size={24} />
              Редактировать запись
            </>
          ) : (
            <>
              <Package className="mr-2 text-green-600" size={24} />
              Добавить новую запись
            </>
          )}
        </h2>
        <button onClick={onCancel} className="text-gray-400 hover:text-gray-600 transition-colors">
          <X size={24} />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1">
            <label className="text-sm font-bold text-gray-700 flex items-center mb-1" htmlFor="date">
              <Calendar size={16} className="mr-1 text-gray-400" />
              Дата выполнения
            </label>
            <input
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all outline-none bg-gray-50/30"
              id="date"
              type="date"
              required
              value={formData.date || ''}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-bold text-gray-700 flex items-center mb-1" htmlFor="work_type">
              <Package size={16} className="mr-1 text-gray-400" />
              Вид работ
            </label>
            <select
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all outline-none bg-gray-50/30 appearance-none"
              id="work_type"
              required
              value={formData.work_type_id || ''}
              onChange={(e) => setFormData({ ...formData, work_type_id: parseInt(e.target.value) })}
            >
              <option value="">Выберите из справочника</option>
              {workTypes.map((type) => (
                <option key={type.id} value={type.id}>
                  {type.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-bold text-gray-700 flex items-center mb-1" htmlFor="volume">
              <Hash size={16} className="mr-1 text-gray-400" />
              Объем и единица измерения
            </label>
            <div className="flex space-x-2">
              <input
                className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all outline-none bg-gray-50/30"
                id="volume"
                type="number"
                step="0.01"
                required
                placeholder="0.00"
                value={formData.volume || ''}
                onChange={(e) => setFormData({ ...formData, volume: parseFloat(e.target.value) })}
              />
              <input
                className="w-24 px-4 py-2.5 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all outline-none bg-gray-50/30 text-center"
                type="text"
                required
                placeholder="ед."
                value={formData.unit || ''}
                onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-bold text-gray-700 flex items-center mb-1" htmlFor="worker_name">
              <User size={16} className="mr-1 text-gray-400" />
              ФИО исполнителя
            </label>
            <input
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all outline-none bg-gray-50/30"
              id="worker_name"
              type="text"
              required
              placeholder="Иванов И.И."
              value={formData.worker_name || ''}
              onChange={(e) => setFormData({ ...formData, worker_name: e.target.value })}
            />
          </div>
        </div>

        <div className="flex items-center justify-end space-x-3 mt-8 pt-6 border-t border-gray-100">
          <button
            className="px-6 py-2.5 rounded-xl font-bold text-gray-500 hover:bg-gray-100 transition-colors"
            type="button"
            onClick={onCancel}
          >
            Отмена
          </button>
          <button
            className="px-8 py-2.5 rounded-xl font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-500/30 transition-all flex items-center active:scale-95"
            type="submit"
          >
            <Save size={18} className="mr-2" />
            Сохранить запись
          </button>
        </div>
      </form>
    </div>
  );
};

export default WorkEntryForm;
