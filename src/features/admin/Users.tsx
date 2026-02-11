import React, { useState } from 'react'
import { MOCK_USERS } from '../../lib/mockData'
import { Card, Badge, PageHeader, Button, Drawer } from '../../components/common'
import { Plus } from 'lucide-react'

export default function AdminUsers() {
  const [selectedUser, setSelectedUser] = useState<any>(null)

  return (
    <div>
      <PageHeader
        title="Kullanıcı Yönetimi"
        action={
          <Button>
            <Plus className="w-4 h-4 mr-2" /> Yeni Kullanıcı
          </Button>
        }
      />

      <Card>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-neutral-200 dark:divide-slate-700">
            <thead className="bg-neutral-50 dark:bg-slate-800/50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-slate-400 uppercase">Ad Soyad</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-slate-400 uppercase">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-slate-400 uppercase">Rol</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-slate-400 uppercase">Durum</th>
                <th className="px-6 py-3 text-right"></th>
              </tr>
            </thead>

            <tbody className="divide-y divide-neutral-200 dark:divide-slate-700">
              {MOCK_USERS.map(user => (
                <tr key={user.id} className="hover:bg-neutral-50 dark:hover:bg-slate-800">
                  <td className="px-6 py-4 whitespace-nowrap font-medium text-neutral-900 dark:text-slate-200">{user.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-neutral-500 dark:text-slate-400">{user.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Badge>{user.role}</Badge>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Badge variant="success">{user.status}</Badge>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <Button size="sm" variant="ghost" onClick={() => setSelectedUser(user)}>
                      Görüntüle
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Drawer isOpen={!!selectedUser} onClose={() => setSelectedUser(null)} title="Kullanıcı Detayı">
        {selectedUser && (
          <div className="space-y-4">
            <div className="h-16 w-16 bg-primary-100 rounded-full flex items-center justify-center text-2xl font-bold text-primary-700 mx-auto">
              {selectedUser.name.charAt(0)}
            </div>

            <div className="text-center">
              <h4 className="text-lg font-bold dark:text-white">{selectedUser.name}</h4>
              <p className="text-neutral-500 dark:text-slate-400">{selectedUser.email}</p>
            </div>

            <div className="border-t dark:border-slate-700 pt-4 space-y-2 text-slate-700 dark:text-slate-300">
              <p><strong>Rol:</strong> {selectedUser.role}</p>
              <p><strong>Durum:</strong> {selectedUser.status}</p>
              {selectedUser.specialty && <p><strong>Uzmanlık:</strong> {selectedUser.specialty}</p>}
              <p><strong>ID:</strong> {selectedUser.id}</p>
            </div>

            <div className="pt-4">
              <Button variant="destructive" className="w-full">Hesabı Pasife Al</Button>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  )
}
