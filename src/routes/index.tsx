import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight, Bath, BedDouble, CalendarDays, Star, Check, Heart, Instagram, MapPin, Menu, PawPrint, Phone, Scissors, ShieldCheck, ShoppingBag, Sparkles, Syringe, X,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Patas & Focinhos Spa Pet | Cuidado e carinho para seu pet" },
      { name: "description", content: "Banho, tosa e momentos de cuidado para seu melhor amigo. Conheça o Patas & Focinhos Spa Pet." },
    ],
  }),
  component: HomePage,
});

const services = [
  { icon: ShoppingBag, name: "Pet Shop", text: "Produtos e itens para o cuidado, o conforto e o dia a dia do seu melhor amigo.", category: "Loja & produtos" },
  { icon: Bath, name: "Banho e Tosa", text: "Higiene e cuidado com a pelagem para seu pet ficar limpinho e confortável.", category: "Banho & estética" },
  { icon: Sparkles, name: "Hidratação das patinhas", text: "Cuidado especial para manter as patinhas macias e bem cuidadas.", category: "Banho & estética" },
  { icon: Scissors, name: "Desembolo", text: "Cuidado delicado para remover nós e facilitar a manutenção da pelagem.", category: "Banho & estética" },
  { icon: Sparkles, name: "Hidratação", text: "Tratamento para ajudar a deixar os pelos macios, hidratados e brilhantes.", category: "Banho & estética" },
  { icon: Heart, name: "Penteados", text: "Um toque de charme para deixar seu pet ainda mais lindo.", category: "Banho & estética" },
  { icon: Scissors, name: "Corte de unhas", text: "Atenção ao comprimento das unhas para o conforto no dia a dia.", category: "Banho & estética" },
  { icon: ShieldCheck, name: "Higiene bucal", text: "Cuidados de higiene para a saúde e o bem-estar bucal do seu pet.", category: "Banho & estética" },
  { icon: Sparkles, name: "Limpeza de ouvido", text: "Higienização cuidadosa da região externa dos ouvidos.", category: "Banho & estética" },
  { icon: Heart, name: "Cromoterapia", text: "Uma experiência de cuidado complementar durante o momento de spa.", category: "Spa & bem-estar" },
  { icon: Sparkles, name: "Banho de Ozônio", text: "Um cuidado especial com ozônio durante o banho do seu pet.", category: "Spa & bem-estar" },
  { icon: PawPrint, name: "Day care (creche)", text: "Um espaço para seu pet passar o dia com atenção e cuidado.", category: "Creche & hospedagem" },
  { icon: BedDouble, name: "Hotel Pet", text: "Um espaço para seu pet ficar hospedado com atenção e carinho.", category: "Creche & hospedagem" },
];

const serviceGroups = [
  { name: "Banho & estética", intro: "Higiene, beleza e cuidados especiais para manter seu pet confortável." },
  { name: "Spa & bem-estar", intro: "Momentos extras de cuidado para seu companheiro relaxar e se sentir bem." },
  { name: "Creche & hospedagem", intro: "Atenção, companhia e acolhimento enquanto você cuida da sua rotina." },
  { name: "Loja & produtos", intro: "Itens selecionados para acompanhar o cuidado do seu pet em casa." },
];

const benefits = [
  ["Carinho de verdade", "Cada pet é único e merece atenção individual."],
  ["Ambiente acolhedor", "Um espaço pensado para o bem-estar do seu companheiro."],
  ["Cuidado em cada detalhe", "Atenção à higiene, ao conforto e à segurança."],
];

function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const whatsapp = "5511965425386";
  const bookingUrl = `https://wa.me/${whatsapp}?text=${encodeURIComponent("Olá! Gostaria de agendar um horário para meu pet.")}`;

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="pet-site">
      <div className="announcement"><PawPrint size={15} /> Um cuidado especial para quem enche sua vida de amor <span>♡</span></div>
      <header className="pet-header">
        <a className="brand" href="#inicio" aria-label="Patas e Focinhos - início">
          <img className="brand-logo" src="/patas-focinhos-logo.png" alt="Patas & Focinhos Spa Pet" />
        </a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menu">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>
          <a href="#inicio" onClick={closeMenu}>Início</a><a href="#servicos" onClick={closeMenu}>Serviços</a><a href="#sobre" onClick={closeMenu}>Nosso cuidado</a><a href="#vacinacao" onClick={closeMenu}>Vacinação</a><a href="#avaliacoes" onClick={closeMenu}>Avaliações</a><a href="#localizacao" onClick={closeMenu}>Localização</a><a href="#contato" onClick={closeMenu}>Contato</a>
          <a className="instagram-cta" href="https://www.instagram.com/patasefocinhosspa/" target="_blank" rel="noreferrer"><Instagram size={16}/> Instagram</a><a className="nav-cta" href={bookingUrl}>Agendar horário <ArrowRight size={16} /></a>
        </nav>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-copy">
          <span className="eyebrow"><Heart size={15} fill="currentColor" /> Amor em forma de cuidado</span>
          <h1>Seu pet merece<br />um dia de <em>spa.</em></h1>
          <p>Mais do que banho e tosa: um momento de carinho, cuidado e bem-estar para quem faz parte da sua família.</p>
          <div className="hero-actions"><a className="button-primary" href={bookingUrl}>Quero agendar <ArrowRight size={18} /></a><a className="text-link" href="#servicos">Conheça nossos serviços</a></div>
          <div className="hero-note"><span className="note-paws"><PawPrint size={17}/></span><span><b>Feito com carinho</b><small>Porque eles merecem o melhor.</small></span></div>
        </div>
        <div className="hero-visual">
          <img src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=1200&q=85" alt="Cachorrinho recebendo carinho" />
          <div className="floating-card"><span className="floating-icon"><Heart size={18} fill="currentColor" /></span><span><b>Carinho em cada detalhe</b><small>O bem-estar vem primeiro</small></span></div>
          <div className="hero-sticker">feito com<br/><b>amor</b> ♡</div>
        </div>
        <div className="hero-deco deco-one">✳</div><div className="hero-deco deco-two">✳</div>
      </section>

      <section className="trust-strip"><div><ShieldCheck/><span><b>Cuidado responsável</b><small>Respeito ao seu pet</small></span></div><div><Heart/><span><b>Atendimento carinhoso</b><small>Um pet por vez, com atenção</small></span></div><div><Sparkles/><span><b>Momentos especiais</b><small>Bem-estar de focinho a patinha</small></span></div></section>

      <section className="services section-pad" id="servicos">
        <div className="section-heading"><span className="eyebrow">Nosso carinho em forma de serviço</span><h2>Um cuidado para cada<br/><em>patinha.</em></h2><p>Tudo pensado para deixar seu melhor amigo limpinho, confortável e cheio de alegria.</p></div>
        <div className="service-groups">{serviceGroups.map((group, index) => <div className="service-group" key={group.name}><div className="service-group-heading"><span className="service-group-number">0{index + 1}</span><div><h3>{group.name}</h3><p>{group.intro}</p></div></div><div className="service-grid">{services.filter((service) => service.category === group.name).map((service) => { const Icon = service.icon; return <article className="service-card" key={service.name}><div className="service-icon"><Icon size={25}/></div><div className="service-card-copy"><h4>{service.name}</h4><p>{service.text}</p><a href={bookingUrl}>Tenho interesse <ArrowRight size={15}/></a></div></article>; })}</div></div>)}</div>
      </section>

      <section className="vaccines section-pad" id="vacinacao">
        <div className="vaccine-intro">
          <span className="eyebrow"><Syringe size={16}/> Saúde e prevenção</span>
          <h2>Vai viajar com seu pet?<br/><em>Não deixe a vacinação para a última hora!</em></h2>
          <p>Com a chegada das férias, viagens e confraternizações, é hora de colocar a saúde do seu melhor amigo em dia! No Patas & Focinhos Spa Pet, estamos com a agenda de vacinação aberta para cuidar de quem faz parte da sua família. 💗</p>
        </div>
        <div className="vaccine-panel">
          <div className="vaccine-panel-heading"><span className="vaccine-icon"><Syringe size={25}/></span><div><b>Vacinas disponíveis</b><small>Consulte nossa equipe e agende</small></div></div>
          <div className="vaccine-list">
            <div><Check/><span><b>V10</b><small>Proteção contra doenças importantes.</small></span></div>
            <div><Check/><span><b>Giardia</b><small>Prevenção contra a giardíase.</small></span></div>
            <div><Check/><span><b>Gripe</b><small>Proteção contra doenças respiratórias.</small></span></div>
            <div><Check/><span><b>Raiva</b><small>Proteção essencial para a saúde do seu pet e de todos ao redor.</small></span></div>
          </div>
          <div className="travel-alert"><b>✈️ Vai viajar? Fique atento!</b><p>Antes de pegar a estrada ou embarcar com seu companheiro, verifique a carteirinha de vacinação e os requisitos exigidos para o destino. Algumas vacinas precisam ser aplicadas com antecedência para garantir a proteção adequada.</p></div>
          <p className="vaccine-reminder">💗 Não espere chegar a data da viagem! Antecipe os cuidados e proporcione mais segurança, saúde e tranquilidade para seu melhor amigo.</p>
          <a className="button-primary" href={bookingUrl}><CalendarDays size={18}/> Agende agora <ArrowRight size={18}/></a>
          <small className="vaccine-note">A indicação e o calendário de vacinação devem ser avaliados pelo médico-veterinário, conforme a saúde, idade e histórico do animal.</small>
        </div>
      </section>

      <section className="about section-pad" id="sobre">
        <div className="about-photo"><img src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1100&q=85" alt="Dois cachorros felizes juntos" /><span className="photo-caption"><PawPrint size={17}/> Cuidado que vem do coração</span></div>
        <div className="about-copy"><span className="eyebrow">Muito prazer, somos o Patas & Focinhos</span><h2>Seu melhor amigo<br/>em boas <em>patas.</em></h2><p>Acreditamos que cuidar de um pet é também cuidar de uma parte da família. Por isso, cada visita é feita com paciência, atenção e muito carinho.</p><div className="benefit-list">{benefits.map(([title, text]) => <div className="benefit" key={title}><span><Check size={16}/></span><div><b>{title}</b><small>{text}</small></div></div>)}</div><a className="button-primary" href="#contato">Venha conhecer <ArrowRight size={18}/></a></div>
      </section>



      <section className="reviews section-pad" id="avaliacoes">
        <div className="reviews-heading">
          <span className="eyebrow"><Star size={16} fill="currentColor"/> A confiança de quem já conhece</span>
          <h2>Quem ama, <em>recomenda.</em></h2>
          <p>Veja o que os tutores compartilham sobre a experiência no Patas & Focinhos.</p>
        </div>
        <div className="google-rating-card">
          <div className="google-rating-score">
            <strong>4,7</strong>
            <span className="google-stars" aria-label="4,7 de 5 estrelas">★★★★★</span>
            <small>Nota no Google</small>
            <small>71 avaliações</small>
          </div>
          <div className="review-highlights">
            <h3>O que os tutores destacam</h3>
            <div><Heart size={18}/><span><b>Carinho e acolhimento</b><small>Atenção afetuosa e cuidado individual com os pets.</small></span></div>
            <div><ShieldCheck size={18}/><span><b>Confiança e profissionalismo</b><small>Tutores ressaltam a tranquilidade de deixar seus pets bem cuidados.</small></span></div>
            <div><PawPrint size={18}/><span><b>Comunicação durante o dia</b><small>Relatos destacam as atualizações sobre alimentação, brincadeiras e comportamento.</small></span></div>
            <a className="button-primary" href="https://www.google.com/maps/search/?api=1&query=Patas%20e%20Focinhos%20Spa%20Pet&query_place_id=ChIJswDd2dZZzpQRB5F8c5b9C4c" target="_blank" rel="noreferrer">Ler avaliações no Google <ArrowRight size={18}/></a>
          </div>
        </div>
        <p className="reviews-disclaimer">Nota e quantidade de avaliações consultadas na ficha pública do Google. Os destaques acima resumem temas recorrentes dos comentários; consulte o Google para ler as avaliações originais.</p>
      </section>

      <section className="quote-band"><span>“</span><p>Pequenos cuidados, grandes demonstrações de amor.</p><span>♡</span></section>


      <section className="location section-pad" id="localizacao">
        <div className="location-heading">
          <span className="eyebrow"><MapPin size={16}/> Estamos esperando por vocês</span>
          <h2>Venha nos <em>visitar!</em></h2>
          <p>Traga seu melhor amigo para conhecer nosso espaço. Será um prazer receber vocês!</p>
        </div>
        <div className="location-card">
          <div className="location-info">
            <span className="location-icon"><MapPin size={25}/></span>
            <h3>Como chegar</h3>
            <p className="location-address">Rua Martim Burchard, 312<br/>Brás – São Paulo, SP</p>
            <p className="location-hint">Consulte a rota no Google Maps e venha com tranquilidade.</p>
            <a className="button-primary" href="https://share.google/4lbir0WBiNGuZg5TE" target="_blank" rel="noreferrer">Abrir rota no Google Maps <ArrowRight size={18}/></a>
          </div>
          <div className="location-map">
            <iframe title="Mapa de localização do Patas & Focinhos Spa Pet" src="https://maps.google.com/maps?q=Rua%20Martim%20Burchard%2C%20312%2C%20Br%C3%A1s%2C%20S%C3%A3o%20Paulo%2C%20SP&t=&z=16&ie=UTF8&iwloc=&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </section>

      <section className="contact section-pad" id="contato">
        <div className="contact-card"><div className="contact-copy"><span className="eyebrow">Vamos cuidar de quem você ama?</span><h2>Um banho de carinho<br/>está esperando por <em>ele.</em></h2><p>Entre em contato para tirar dúvidas e combinar o melhor horário para seu pet.</p><div className="contact-details"><p><MapPin size={17}/> Rua Martim Burchard, 312 – Brás – São Paulo</p><p><Phone size={17}/> (11) 96542-5386</p><p><Instagram size={17}/> @patasefocinhosspa</p></div><div className="contact-actions"><a className="button-light" href={bookingUrl}>Agendar pelo WhatsApp <ArrowRight size={18}/></a><a className="instagram-button" href="https://www.instagram.com/patasefocinhosspa/" target="_blank" rel="noreferrer"><Instagram size={18}/> Acompanhe no Instagram</a></div></div><div className="contact-art"><img src="https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=700&q=85" alt="Cachorro golden retriever sorrindo" /></div></div>
      </section>

      <footer className="pet-footer"><a className="brand footer-brand" href="#inicio"><img className="brand-logo footer-logo" src="/patas-focinhos-logo.png" alt="Patas & Focinhos Spa Pet" /></a><p>Feito com amor para quem ama sem medida. ♡</p><span className="copyright">© {new Date().getFullYear()} Patas & Focinhos Spa Pet</span></footer>
    </main>
  );
}
