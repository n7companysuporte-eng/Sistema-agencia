// README + CÓDIGO COMPLETO
// Sistema interno pronto para subir na Vercel
// Stack: Next.js (App Router) + LocalStorage (MVP)

/* =============================
   📁 ESTRUTURA DO PROJETO
=============================
/app
  /page.tsx          → Login simples
  /dashboard/page.tsx→ Painel principal
  /layout.tsx
/components
  ClientForm.tsx
  ClientTable.tsx
/lib
  storage.ts
/styles
  globals.css
*/

/* =============================
   1️⃣ INSTALAÇÃO LOCAL
=============================
1. Crie o projeto:
   npx create-next-app@latest agencia-clientes
2. Substitua os arquivos pelos abaixo
3. npm run dev
*/

/* =============================
   2️⃣ LAYOUT GLOBAL
=============================*/

// app/layout.tsx
import './globals.css'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}

/* =============================
   3️⃣ LOGIN SIMPLES
=============================*/

// app/page.tsx
'use client'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function Login() {
  const [senha, setSenha] = useState('')
  const router = useRouter()

  function entrar() {
    if (senha === 'admin123') {
      localStorage.setItem('auth', 'true')
      router.push('/dashboard')
    } else {
      alert('Senha incorreta')
    }
  }

  return (
    <div className="login">
      <h1>Sistema Agência</h1>
      <input placeholder="Senha" type="password" onChange={e => setSenha(e.target.value)} />
      <button onClick={entrar}>Entrar</button>
    </div>
  )
}

/* =============================
   4️⃣ DASHBOARD
=============================*/

// app/dashboard/page.tsx
'use client'
import ClientForm from '@/components/ClientForm'
import ClientTable from '@/components/ClientTable'

export default function Dashboard() {
  return (
    <div className="dashboard">
      <h2>Clientes Ativos</h2>
      <ClientForm />
      <ClientTable />
    </div>
  )
}

/* =============================
   5️⃣ FORMULÁRIO CLIENTE
=============================*/

// components/ClientForm.tsx
'use client'
import { useState } from 'react'
import { saveClient } from '@/lib/storage'

export default function ClientForm() {
  const [nome, setNome] = useState('')
  const [servico, setServico] = useState('')
  const [entrada, setEntrada] = useState('')
  const [meses, setMeses] = useState(1)

  function salvar() {
    saveClient({ nome, servico, entrada, meses })
    window.location.reload()
  }

  return (
    <div className="form">
      <input placeholder="Nome do cliente" onChange={e => setNome(e.target.value)} />
      <input placeholder="Serviço" onChange={e => setServico(e.target.value)} />
      <input type="date" onChange={e => setEntrada(e.target.value)} />
      <input type="number" placeholder="Meses" onChange={e => setMeses(Number(e.target.value))} />
      <button onClick={salvar}>Salvar</button>
    </div>
  )
}

/* =============================
   6️⃣ TABELA CLIENTES
=============================*/

// components/ClientTable.tsx
'use client'
import { getClients } from '@/lib/storage'

export default function ClientTable() {
  const clients = getClients()
  const hoje = new Date()

  return (
    <table>
      <thead>
        <tr>
          <th>Cliente</th>
          <th>Serviço</th>
          <th>Entrada</th>
          <th>Vencimento</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {clients.map((c: any, i: number) => {
          const venc = new Date(c.vencimento)
          const status = venc < hoje ? 'Vencido' : 'Ativo'
          return (
            <tr key={i}>
              <td>{c.nome}</td>
              <td>{c.servico}</td>
              <td>{c.entrada}</td>
              <td>{c.vencimento}</td>
              <td>{status}</td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}

/* =============================
   7️⃣ STORAGE (LOCAL)
=============================*/

// lib/storage.ts
export function saveClient(data: any) {
  const list = JSON.parse(localStorage.getItem('clients') || '[]')
  const entrada = new Date(data.entrada)
  const venc = new Date(entrada)
  venc.setMonth(venc.getMonth() + data.meses)

  list.push({
    ...data,
    vencimento: venc.toISOString().split('T')[0]
  })

  localStorage.setItem('clients', JSON.stringify(list))
}

export function getClients() {
  return JSON.parse(localStorage.getItem('clients') || '[]')
}

/* =============================
   8️⃣ ESTILO SIMPLES
=============================*/

// styles/globals.css
body { font-family: Arial; background:#0f172a; color:white; padding:40px }
input, button { padding:10px; margin:5px }
table { width:100%; margin-top:20px }
th, td { border-bottom:1px solid #334155; padding:10px }
button { background:#ef4444; color:white; border:none }
.login, .dashboard { max-width:800px; margin:auto }
