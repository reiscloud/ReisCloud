import { Card, CardContent } from "@/components/ui/card"; import { Button } from "@/components/ui/button"; import { ShieldCheck, Cloud, Cpu, Gamepad2, Briefcase, PenTool, Mail, MessageCircle } from "lucide-react"; import { motion } from "framer-motion";

// App principal com páginas separadas export default function ReisCloudSite() { return ( <div className="font-inter bg-white text-slate-800"> {/* HERO */} <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-24 px-6"> <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-6xl mx-auto text-center"> <h1 className="text-4xl md:text-5xl font-bold mb-6">Seu PC Virtual na Nuvem</h1> <p className="text-lg md:text-xl mb-8">Alto desempenho para jogos, trabalho e criação — sem precisar de hardware caro.</p> <Button className="bg-green-500 hover:bg-green-600 text-lg px-8 py-4 rounded-2xl">Ver Planos</Button> </motion.div> </section>

{/* O QUE É */}
  <section className="py-20 px-6 max-w-6xl mx-auto">
    <h2 className="text-3xl font-bold text-center mb-12">O que é a Reis Cloud?</h2>
    <div className="grid md:grid-cols-4 gap-6">
      {[{ icon: Cloud, text: "Sem comprar PC caro" }, { icon: Cpu, text: "Alto desempenho" }, { icon: ShieldCheck, text: "Seguro e privado" }, { icon: Gamepad2, text: "Acesse de qualquer lugar" }].map((item, i) => (
        <Card key={i} className="rounded-2xl shadow-md">
          <CardContent className="p-6 text-center">
            <item.icon className="mx-auto mb-4 text-blue-600" size={36} />
            <p className="font-medium">{item.text}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  </section>

  {/* PARA QUEM */}
  <section className="bg-slate-50 py-20 px-6">
    <h2 className="text-3xl font-bold text-center mb-12">Para quem é?</h2>
    <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6">
      {[{ icon: Gamepad2, text: "Gamers" }, { icon: PenTool, text: "Designers & Editores" }, { icon: Briefcase, text: "Trabalho Remoto" }].map((item, i) => (
        <Card key={i} className="rounded-2xl">
          <CardContent className="p-6 text-center">
            <item.icon className="mx-auto mb-4 text-green-600" size={36} />
            <p className="font-medium">{item.text}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  </section>

  {/* PLANOS */}
  <section className="py-20 px-6 max-w-6xl mx-auto">
    <h2 className="text-3xl font-bold text-center mb-12">Planos por Hora</h2>
    <div className="grid md:grid-cols-5 gap-4">
      {[{ h: "1 Hora", p: "R$ 3" }, { h: "2 Horas", p: "R$ 5" }, { h: "3 Horas", p: "R$ 7" }, { h: "4 Horas", p: "R$ 10" }, { h: "5 Horas", p: "R$ 12" }].map((plan, i) => (
        <Card key={i} className="rounded-2xl border-2 border-blue-600">
          <CardContent className="p-6 text-center">
            <h3 className="text-xl font-bold mb-2">{plan.h}</h3>
            <p className="text-2xl font-bold text-blue-600 mb-4">{plan.p}</p>
            <p className="text-sm mb-2">22 vCPU • 32GB RAM</p>
            <p className="text-sm mb-2">GPU Nvidia T4 (RTX equivalente)</p>
            <p className="text-sm mb-4">Anti-AFK: 10 minutos</p>
            <Button className="bg-green-500 hover:bg-green-600 rounded-xl">Contratar</Button>
          </CardContent>
        </Card>
      ))}
    </div>
  </section>

  {/* COMO FUNCIONA */}
  <section className="bg-slate-50 py-20 px-6">
    <h2 className="text-3xl font-bold text-center mb-12">Como funciona?</h2>
    <ol className="max-w-3xl mx-auto space-y-4 list-decimal list-inside text-lg">
      <li>Escolha um plano por horas</li>
      <li>Receba acesso ao seu PC virtual</li>
      <li>Conecte-se de qualquer dispositivo</li>
      <li>Use como se fosse seu computador</li>
    </ol>
  </section>

  {/* SEGURANÇA */}
  <section className="py-20 px-6 max-w-5xl mx-auto text-center">
    <h2 className="text-3xl font-bold mb-8">Segurança e Confiança</h2>
    <p className="mb-4">✔ Dados criptografados</p>
    <p className="mb-4">✔ Acesso privado e isolado</p>
    <p className="mb-4">✔ Infraestrutura cloud confiável</p>
    <p>✔ Suporte via E-mail e Discord</p>
  </section>

  {/* DEPOIMENTOS */}
  <section className="bg-slate-50 py-20 px-6 text-center">
    <h2 className="text-3xl font-bold mb-6">Depoimentos</h2>
    <p className="italic">Projeto em fase inicial com clientes beta.</p>
  </section>

  {/* RODAPÉ */}
  <footer className="bg-blue-800 text-white py-12 px-6">
    <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
      <div>
        <h3 className="font-bold mb-2">Reis Cloud</h3>
        <p>PCs virtuais de alto desempenho sob demanda.</p>
      </div>
      <div>
        <h3 className="font-bold mb-2">Contato</h3>
        <p className="flex items-center gap-2"><Mail size={16}/> suporte@reiscloud.com</p>
        <p className="flex items-center gap-2"><MessageCircle size={16}/> Discord Oficial</p>
        <p>TikTok: @reiscloud</p>
      </div>
      <div>
        <h3 className="font-bold mb-2">Legal</h3>
        <p>Termos de Uso</p>
        <p>Política de Privacidade</p>
      </div>
    </div>
  </footer>
</div>

); }
