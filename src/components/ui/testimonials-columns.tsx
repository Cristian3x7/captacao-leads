export const testimonials = [
  {
    text: "Depois do diagnóstico, reformulamos toda a estratégia de captação. Em 4 meses o faturamento cresceu 60% sem aumentar o time.",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    name: "Rafael Souza",
    role: "CEO, Construtora RS",
  },
  {
    text: "Achei que marketing digital era coisa de empresa grande. Eles mostraram um caminho simples e prático. Triplicamos os leads em 3 meses.",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    name: "Camila Ferreira",
    role: "Fundadora, Clínica Bem Estar",
  },
  {
    text: "A clareza que o diagnóstico trouxe não tem preço. Parei de gastar dinheiro errado e comecei a investir onde realmente funciona.",
    image: "https://randomuser.me/api/portraits/men/55.jpg",
    name: "André Costa",
    role: "Sócio, Grupo Aliança",
  },
  {
    text: "Em 90 dias passamos de R$ 80k para R$ 200k de faturamento mensal. O método é direto ao ponto, sem enrolação.",
    image: "https://randomuser.me/api/portraits/women/21.jpg",
    name: "Juliana Martins",
    role: "Diretora Comercial, EduTech",
  },
  {
    text: "Finalmente entendi por que minhas campanhas não convertiam. O diagnóstico foi um divisor de águas pro meu negócio.",
    image: "https://randomuser.me/api/portraits/men/67.jpg",
    name: "Marcos Oliveira",
    role: "Proprietário, Rede de Franquias",
  },
  {
    text: "Profissionalismo, clareza e resultado. Recomendo pra qualquer empresário que quer crescer de verdade e não só investir às cegas.",
    image: "https://randomuser.me/api/portraits/women/38.jpg",
    name: "Patrícia Lima",
    role: "CEO, PL Consultoria",
  },
  {
    text: "Minha maior dificuldade era atrair clientes de qualidade. Hoje tenho uma fila de espera. Não imaginava que era tão resolvível.",
    image: "https://randomuser.me/api/portraits/men/12.jpg",
    name: "Bruno Alves",
    role: "Fundador, Studio Design",
  },
  {
    text: "O atendimento é diferente: ouvem de verdade antes de propor qualquer coisa. Resultado: ROI de 4x no primeiro semestre.",
    image: "https://randomuser.me/api/portraits/women/59.jpg",
    name: "Renata Vieira",
    role: "Gestora de Marketing, Varejo",
  },
  {
    text: "Transformaram minha visão de negócio. Em vez de apagar incêndio todo dia, agora tenho uma estratégia clara de crescimento.",
    image: "https://randomuser.me/api/portraits/men/41.jpg",
    name: "Diego Nunes",
    role: "COO, Startup de SaaS",
  },
];

const Card = ({ text, image, name, role }: typeof testimonials[0]) => (
  <div className="p-6 rounded-2xl border border-[#1e1e1e] bg-[#111] w-72 flex-shrink-0">
    <p className="text-[#888] text-sm leading-relaxed">"{text}"</p>
    <div className="flex items-center gap-3 mt-5">
      <img
        width={36}
        height={36}
        src={image}
        alt={name}
        className="h-9 w-9 rounded-full object-cover"
      />
      <div>
        <p className="text-white text-sm font-medium leading-tight">{name}</p>
        <p className="text-[#555] text-xs mt-0.5">{role}</p>
      </div>
    </div>
  </div>
);

export const TestimonialsColumn = ({
  testimonials: items,
  duration = 20,
  className = "",
}: {
  testimonials: typeof testimonials;
  duration?: number;
  className?: string;
}) => {
  return (
    <div className={`overflow-hidden ${className}`} style={{ maxHeight: 600 }}>
      <div
        className="flex flex-col gap-4"
        style={{
          animation: `scrollUp ${duration}s linear infinite`,
        }}
      >
        {[...items, ...items].map((t, i) => (
          <Card key={i} {...t} />
        ))}
      </div>

      <style>{`
        @keyframes scrollUp {
          0%   { transform: translateY(0); }
          100% { transform: translateY(-50%); }
        }
      `}</style>
    </div>
  );
};
