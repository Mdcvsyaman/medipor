import { Link } from 'react-router-dom'
import { Card } from '../../components/common'
import { Server, ArrowRight } from 'lucide-react'

export default function AdminMicroservices() {
  const services = [
    { id: 'auth-service', name: 'Auth Service', desc: 'Kimlik doğrulama ve oturum yönetimi' },
    { id: 'patient-api', name: 'Patient API', desc: 'Hasta kayıtları ve randevu işlemleri' },
    { id: 'doctor-api', name: 'Doctor API', desc: 'Doktor yönetimi ve hasta takibi' },
    { id: 'messaging-service', name: 'Messaging Service', desc: 'Gerçek zamanlı mesajlaşma' }
  ]

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-neutral-800 dark:text-white">
        Mikroservisler
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map(s => (
          <Link key={s.id} to={`/admin/microservices/${s.id}`}>
            <Card className="p-6 hover:border-primary-400 dark:hover:border-primary-600 transition-colors cursor-pointer">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <Server className="w-5 h-5 text-primary-600" />
                    <h2 className="text-lg font-semibold text-neutral-800 dark:text-white">
                      {s.name}
                    </h2>
                  </div>
                  <p className="text-sm text-neutral-500 dark:text-slate-400 mt-1">
                    {s.desc}
                  </p>
                </div>

                <ArrowRight className="w-5 h-5 text-neutral-400 dark:text-slate-500" />
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
