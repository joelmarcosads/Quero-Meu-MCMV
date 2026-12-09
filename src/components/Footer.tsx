import { MapPin, Phone, Mail, ChevronRight, Instagram, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

const WHATSAPP_URL =
  'https://wa.me/5521965928399?text=Ol%C3%A1%2C%20Joel!%20Vim%20pelo%20site%20e%20quero%20simular%20meu%20Minha%20Casa%20Minha%20Vida.';

export default function Footer() {
  const [year, setYear] = useState('2026');
  useEffect(() => { setYear(String(new Date().getFullYear())); }, []);

  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div className="lg:col-span-1">
            <div className="flex flex-col mb-4">
              <span className="font-extrabold text-2xl leading-none text-white tracking-tight">Quero Meu</span>
              <span className="font-black text-xl leading-none text-orange-300 tracking-tighter uppercase">MCMV</span>
            </div>
            <p className="text-sm text-slate-400 mb-6 leading-relaxed">
              Joel Marcos é corretor de imóveis (CRECI 39.583F) especialista no programa Minha Casa Minha Vida em Itaboraí-RJ, com atendimento também em São Gonçalo, Niterói e Maricá. Atendimento humano, transparente e focado na sua aprovação.
            </p>
            <div className="text-sm font-bold text-slate-400">
              CRECI: 39.583F
            </div>
          </div>

          <div>
            <h2 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Links Úteis</h2>
            <ul className="space-y-3 pl-0">
              <li>
                <Link to="/captacaodeimoveis" className="text-sm font-semibold text-orange-400 hover:text-white transition-colors flex items-center">
                  <ChevronRight className="w-4 h-4 mr-1 text-orange-400" /> Avaliar / Vender Imóvel
                </Link>
              </li>
              <li>
                <a href="/#simulacao" className="text-sm hover:text-white transition-colors flex items-center">
                  <ChevronRight className="w-4 h-4 mr-1 text-slate-400" /> Fazer Simulação
                </a>
              </li>
              <li>
                <a href="/#empreendimentos" className="text-sm hover:text-white transition-colors flex items-center">
                  <ChevronRight className="w-4 h-4 mr-1 text-slate-400" /> Ver Imóveis
                </a>
              </li>
              <li>
                <Link to="/minha-casa-minha-vida" className="text-sm hover:text-white transition-colors flex items-center">
                  <ChevronRight className="w-4 h-4 mr-1 text-slate-400" /> Como funciona o MCMV
                </Link>
              </li>
              <li>
                <Link to="/minha-casa-minha-vida-itaborai" className="text-sm hover:text-white transition-colors flex items-center">
                  <ChevronRight className="w-4 h-4 mr-1 text-slate-400" /> MCMV Itaboraí
                </Link>
              </li>
              <li>
                <Link to="/minha-casa-minha-vida-sao-goncalo" className="text-sm hover:text-white transition-colors flex items-center">
                  <ChevronRight className="w-4 h-4 mr-1 text-slate-400" /> MCMV São Gonçalo
                </Link>
              </li>
              <li>
                <Link to="/financiamento-minha-casa-minha-vida" className="text-sm hover:text-white transition-colors flex items-center">
                  <ChevronRight className="w-4 h-4 mr-1 text-slate-400" /> Financiamento e FGTS
                </Link>
              </li>
              <li>
                <Link to="/subsidio-minha-casa-minha-vida" className="text-sm hover:text-white transition-colors flex items-center">
                  <ChevronRight className="w-4 h-4 mr-1 text-slate-400" /> Subsídio MCMV
                </Link>
              </li>
              <li>
                <Link to="/fgts-minha-casa-minha-vida" className="text-sm hover:text-white transition-colors flex items-center">
                  <ChevronRight className="w-4 h-4 mr-1 text-slate-400" /> Uso do FGTS
                </Link>
              </li>
              <li>
                <Link to="/renda-minha-casa-minha-vida" className="text-sm hover:text-white transition-colors flex items-center">
                  <ChevronRight className="w-4 h-4 mr-1 text-slate-400" /> Faixas de Renda
                </Link>
              </li>
              <li>
                <Link to="/documentos-minha-casa-minha-vida" className="text-sm hover:text-white transition-colors flex items-center">
                  <ChevronRight className="w-4 h-4 mr-1 text-slate-400" /> Documentos Caixa
                </Link>
              </li>
              <li>
                <Link to="/sobre" className="text-sm hover:text-white transition-colors flex items-center">
                  <ChevronRight className="w-4 h-4 mr-1 text-slate-400" /> Sobre o Corretor
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Contatos</h2>
            <ul className="space-y-4">
              <li className="flex items-start">
                <Phone className="w-5 h-5 mr-3 text-orange-300 shrink-0" />
                <div>
                  <div className="text-sm font-medium text-white mb-0.5">WhatsApp Central</div>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm hover:text-white transition-colors"
                  >
                    (21) 96592-8399
                  </a>
                </div>
              </li>
              <li className="flex items-start">
                <Mail className="w-5 h-5 mr-3 text-orange-300 shrink-0" />
                <div>
                  <div className="text-sm font-medium text-white mb-0.5">E-mail Comercial</div>
                  <a href="mailto:contato@queromeumcmv.com.br" className="text-sm hover:text-white transition-colors">
                    contato@queromeumcmv.com.br
                  </a>
                </div>
              </li>
              <li className="flex items-start">
                <Instagram className="w-5 h-5 mr-3 text-orange-300 shrink-0" />
                <div>
                  <div className="text-sm font-medium text-white mb-0.5">Instagram</div>
                  <a
                    href="https://www.instagram.com/queromeumcmv/"
                    target="_blank"
                    rel="noopener"
                    aria-label="Instagram de Joel Marcos, corretor especialista em Minha Casa Minha Vida em Itaboraí"
                    className="text-sm hover:text-white transition-colors"
                  >
                    @queromeumcmv
                  </a>
                </div>
              </li>
              <li className="flex items-start">
                <Facebook className="w-5 h-5 mr-3 text-orange-300 shrink-0" />
                <div>
                  <div className="text-sm font-medium text-white mb-0.5">Facebook</div>
                  <a
                    href="https://www.facebook.com/queromeumcmv"
                    target="_blank"
                    rel="noopener"
                    aria-label="Facebook de Joel Marcos, corretor especialista em Minha Casa Minha Vida em Itaboraí"
                    className="text-sm hover:text-white transition-colors"
                  >
                    Quero Meu MCMV
                  </a>
                </div>
              </li>
              <li className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 mr-3 text-orange-300 shrink-0" aria-hidden="true">
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                </svg>
                <div>
                  <div className="text-sm font-medium text-white mb-0.5">Avalie no Google</div>
                  <a
                    href="https://g.page/r/CdJ6uC2_aKKAEBM/review"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Deixar avaliação de Joel Marcos no Google"
                    className="text-sm hover:text-white transition-colors"
                  >
                    Deixe sua avaliação ⭐
                  </a>
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Escritório</h2>
            <div className="flex items-start">
              <MapPin className="w-5 h-5 mr-3 text-orange-300 shrink-0" />
              <p className="text-sm leading-relaxed">
                Rua H, nº 492<br />
                Retiro São Joaquim - Itaboraí - RJ<br />
                CEP: 24813-066<br />
                Atendimento com hora marcada
              </p>
            </div>
          </div>

        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <p>&copy; {year} Quero Meu MCMV. Todos os direitos reservados.</p>
          <div className="flex space-x-6">
            <Link to="/politica-de-privacidade" className="hover:text-white transition-colors">Política de Privacidade (LGPD)</Link>
            <Link to="/termos-de-uso" className="hover:text-white transition-colors">Termos de Uso</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
