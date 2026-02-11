import React, { useState } from 'react'
import { MOCK_CMS_ITEMS, CmsItem } from '../../lib/mockData'
import { Card, Badge, PageHeader, Button, Drawer, Modal, Input, Toast } from '../../components/common'
import { Plus, Edit } from 'lucide-react'

export default function AdminContent() {
  const [contentList, setContentList] = useState<CmsItem[]>(MOCK_CMS_ITEMS)
  const [editingItem, setEditingItem] = useState<CmsItem | null>(null)
  const [isAdding, setIsAdding] = useState(false)
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null)

  const [newItem, setNewItem] = useState<Partial<CmsItem>>({
    page: '',
    section: '',
    title: '',
    content: '',
    status: 'Draft',
  })

  const handleEdit = (item: CmsItem) => {
    setEditingItem({ ...item })
  }

  const handleSave = () => {
    if (!editingItem) return

    const updatedList = contentList.map(item =>
      item.id === editingItem.id
        ? { ...editingItem, lastUpdated: new Date().toISOString().split('T')[0] }
        : item
    )

    setContentList(updatedList)
    setEditingItem(null)
    setToast({ msg: 'İçerik başarıyla güncellendi.', type: 'success' })
  }

  const handleCreate = () => {
    const created: CmsItem = {
      id: `c${Date.now()}`,
      page: newItem.page || 'Genel',
      section: newItem.section || 'Genel',
      title: newItem.title || 'Yeni Başlık',
      content: newItem.content || '',
      lastUpdated: new Date().toISOString().split('T')[0],
      status: 'Draft',
    }

    setContentList([...contentList, created])
    setIsAdding(false)
    setNewItem({ page: '', section: '', title: '', content: '', status: 'Draft' })
    setToast({ msg: 'Yeni içerik oluşturuldu.', type: 'success' })
  }

  return (
    <div>
      {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />}

      <PageHeader
        title="İçerik Yönetimi"
        subtitle="Halka açık sayfaların içeriklerini düzenleyin."
        action={
          <Button onClick={() => setIsAdding(true)}>
            <Plus className="w-4 h-4 mr-2" /> İçerik Ekle
          </Button>
        }
      />

      <Card>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-neutral-200 dark:divide-slate-700">
            <thead className="bg-neutral-50 dark:bg-slate-800/50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-slate-400 uppercase">Sayfa</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-slate-400 uppercase">Bölüm</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-slate-400 uppercase">Başlık</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-slate-400 uppercase">Son Güncelleme</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-slate-400 uppercase">Durum</th>
                <th className="px-6 py-3 text-right"></th>
              </tr>
            </thead>

            <tbody className="divide-y divide-neutral-200 dark:divide-slate-700">
              {contentList.map(item => (
                <tr key={item.id} className="hover:bg-neutral-50 dark:hover:bg-slate-800">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-neutral-900 dark:text-slate-200">{item.page}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-500 dark:text-slate-400">{item.section}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-700 dark:text-slate-300 max-w-xs truncate">{item.title}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-500 dark:text-slate-400">{item.lastUpdated}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <Badge variant={item.status === 'Published' ? 'success' : 'warning'}>{item.status}</Badge>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <Button size="sm" variant="ghost" onClick={() => handleEdit(item)}>
                      <Edit className="w-4 h-4 text-neutral-500 dark:text-slate-400" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Drawer isOpen={!!editingItem} onClose={() => setEditingItem(null)} title="İçerik Düzenle">
        {editingItem && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-neutral-500 dark:text-slate-400 mb-1">Sayfa</label>
                <div className="text-sm font-medium bg-neutral-100 dark:bg-slate-800 p-2 rounded text-slate-700 dark:text-slate-300">
                  {editingItem.page}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-500 dark:text-slate-400 mb-1">Bölüm</label>
                <div className="text-sm font-medium bg-neutral-100 dark:bg-slate-800 p-2 rounded text-slate-700 dark:text-slate-300">
                  {editingItem.section}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-neutral-700 dark:text-slate-300 mb-1">Başlık</label>
              <input
                type="text"
                className="w-full border border-neutral-300 dark:border-slate-600 rounded