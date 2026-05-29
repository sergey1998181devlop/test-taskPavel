import React from 'react';
import type { WorkEntry } from '../types';
import { Trash2, Edit2, ArrowUpDown, Calendar, User, Package, Hash } from 'lucide-react';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';

interface Props {
  entries: WorkEntry[];
  onDelete: (id: number) => void;
  onEdit: (entry: WorkEntry) => void;
  onSort: (column: string) => void;
}

const WorkEntryList: React.FC<Props> = ({ entries, onDelete, onEdit, onSort }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead>
            <tr className="bg-gray-50/50">
              <th
                className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider cursor-pointer hover:text-blue-600 transition-colors group"
                onClick={() => onSort('date')}
              >
                <div className="flex items-center space-x-1">
                  <Calendar size={14} className="text-gray-400 group-hover:text-blue-500" />
                  <span>Дата</span>
                  <ArrowUpDown size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                <div className="flex items-center space-x-1">
                  <Package size={14} className="text-gray-400" />
                  <span>Вид работ</span>
                </div>
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                <div className="flex items-center space-x-1">
                  <Hash size={14} className="text-gray-400" />
                  <span>Объем</span>
                </div>
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                <div className="flex items-center space-x-1">
                  <User size={14} className="text-gray-400" />
                  <span>Исполнитель</span>
                </div>
              </th>
              <th className="px-6 py-4 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">
                Действия
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {entries.map((entry) => (
              <tr key={entry.id} className="hover:bg-blue-50/30 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">
                    {format(new Date(entry.date), 'dd MMMM yyyy', { locale: ru })}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {entry.work_type?.name || 'Н/Д'}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900 font-semibold">
                    {entry.volume} <span className="text-gray-500 font-normal">{entry.unit}</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="h-7 w-7 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-600 mr-2">
                      {entry.worker_name.charAt(0)}
                    </div>
                    <div className="text-sm text-gray-700">{entry.worker_name}</div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div className="flex justify-end space-x-2">
                    <button
                      onClick={() => onEdit(entry)}
                      className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                      title="Редактировать"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button
                      onClick={() => onDelete(entry.id)}
                      className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                      title="Удалить"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {entries.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                  <div className="flex flex-col items-center">
                    <Package size={48} className="text-gray-200 mb-2" />
                    <p className="text-lg font-medium text-gray-400">Записей пока нет</p>
                    <p className="text-sm">Нажмите кнопку «Добавить запись», чтобы начать учет</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default WorkEntryList;
