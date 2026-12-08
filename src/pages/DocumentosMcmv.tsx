import { Helmet } from 'react-helmet-async';
import Header from '../components/Header';
import Footer from '../components/Footer';
import LeadForm from '../components/LeadForm';
import ArticleMeta from '../components/ArticleMeta';
import AuthorProfile from '../components/AuthorProfile';
import { Link } from 'react-router-dom';

export default function DocumentosMcmv() {
  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-accent selection:text-white">
      <Helmet>
        <title>Documentos para o Minha Casa Minha Vida: Lista 2027 (Caixa)</title>
        <meta name="author" content="Market Local Digital" />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <meta name="description" content="CLT, autônomo, MEI ou renda composta: a lista completa de documentos que a Caixa pede no MCMV, para você não travar na análise de crédito." />
        <link rel="canonical" href="https://queromeumcmv.com.br/documentos-minha-casa-minha-vida" />
        <meta property="og:site_name" content="Quero Meu MCMV" />
        <meta property="og:locale" content="pt_BR" />
        <meta property="og:title" content="Documentos para o Minha Casa Minha Vida: Lista 2027 (Caixa)" />
        <meta property="og:description" content="CLT, autônomo, MEI ou renda composta: a lista completa de documentos que a Caixa pede no MCMV, para você não travar na análise de crédito." />
        <meta property="og:url" content="https://queromeumcmv.com.br/documentos-minha-casa-minha-vida" />
        <meta property="og:type" content="article" />
        <meta property="og:image" content="https://queromeumcmv.com.br/capa-site-quero-meu-mcmv-open-graph.webp" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Documentos para o Minha Casa Minha Vida: Lista 2027 (Caixa)" />
        <meta name="twitter:description" content="CLT, autônomo, MEI ou renda composta: a lista completa de documentos que a Caixa pede no MCMV, para você não travar na análise de crédito." />
        <meta name="twitter:image" content="https://queromeumcmv.com.br/capa-site-quero-meu-mcmv-open-graph.webp" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "RealEstateAgent",
              "@id": "https://queromeumcmv.com.br/#realestateagent",
              "name": "Quero Meu MCMV — Joel Costa",
              "url": "https://queromeumcmv.com.br",
              "telephone": "+55-21-97000-0000",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Itaboraí",
                "addressRegion": "RJ",
                "addressCountry": "BR"
              },
              "areaServed": ["Itaboraí", "São Gonçalo", "Niterói", "Maricá"],
              "knowsAbout": "Minha Casa Minha Vida"
            },
            {
              "@type": "BreadcrumbList",
              "itemListElement": [{"@type":"ListItem","position":1,"name":"Início","item":"https://queromeumcmv.com.br/"}, {"@type":"ListItem","position":2,"name":"Documentos MCMV","item":"https://queromeumcmv.com.br/documentos-minha-casa-minha-vida"}]
            }
          ]
        })}</script>
        <meta name="geo.region" content="BR-RJ" />
        <meta name="geo.placename" content="Itaboraí" />
        <meta name="geo.position" content="-22.7667;-42.8619" />
        <meta name="ICBM" content="-22.7667, -42.8619" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [{"@type":"Question","name":"Quais documentos são exigidos no Minha Casa Minha Vida?","acceptedAnswer":{"@type":"Answer","text":"RG e CPF, comprovante de estado civil, comprovante de residência atualizado, comprovantes de renda dos últimos meses (holerite, extrato bancário ou declaração de IR) e extrato do FGTS."}}, {"@type":"Question","name":"Autônomo pode fazer Minha Casa Minha Vida?","acceptedAnswer":{"@type":"Answer","text":"Sim. Autônomos devem apresentar declaração de IR, extratos bancários dos últimos 3 meses e declaração comprobatória de percepção de rendimentos (DECORE) emitida por contador."}}, {"@type":"Question","name":"Preciso de FGTS para o Minha Casa Minha Vida?","acceptedAnswer":{"@type":"Answer","text":"O FGTS não é obrigatório, mas pode ser usado para reduzir o valor financiado ou as parcelas mensais, o que é fortemente recomendado."}}]
        })}</script>
      </Helmet>
      
      <Header />
      
      <main className="flex-grow bg-slate-50 py-12">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 tracking-tight">
            Documentos para o Minha Casa Minha Vida: a lista completa de 2027
          </h1>
          
          <ArticleMeta date="25 de Novembro de 2027" />

          <aside className="not-prose my-6 rounded-xl border-l-4 border-primary bg-blue-50 p-5 answer-box" aria-label="Resposta rápida">
            <p className="text-sm font-bold uppercase tracking-wide text-primary mb-1">Resposta rápida</p>
            <p className="text-slate-800 leading-relaxed">Para começar, a Caixa pede RG e CPF, comprovante de estado civil, comprovante de residência, comprovantes de renda dos últimos meses (holerite, extrato bancário ou declaração de Imposto de Renda, no caso de autônomos) e o extrato do FGTS, se você for usá-lo. A lista final é confirmada na análise de crédito.</p>
          </aside>

          
          <div className="prose prose-slate max-w-none prose-headings:font-bold prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4 prose-p:text-slate-700 prose-p:leading-relaxed">
            
            <h2 id="documentos-basicos">Quais documentos são exigidos no processo?</h2>
            <p className="font-semibold text-lg text-slate-800">
              O banco exige basicamente a comprovação da sua identidade, estado civil, endereço atualizado, além da demonstração da sua estabilidade financeira e comprovação de renda mensal.
            </p>
            <p>
              Separar a documentação corretamente agiliza a análise e aprovação da sua carta de crédito, evitando frustrações durante o <Link to="/financiamento-minha-casa-minha-vida" className="text-primary hover:underline">processo de financiamento habitacional</Link>. É importante lembrar que, se você for realizar composição de renda com um parceiro ou parente, essa mesma lista de documentos deverá ser apresentada por todas as partes envolvidas no contrato.
            </p>

            <h2 id="lista-clt">Documentação Geral e para quem trabalha de Carteira Assinada (CLT)</h2>
            <p className="font-semibold text-slate-800">
              Se você trabalha sob o regime de carteira assinada, o processo de comprovação é muito simplificado. O principal documento comprobatório exigido pelo banco são os contracheques (holerites) mais recentes emitidos pelo seu empregador.
            </p>
            <ul>
              <li>Documento de Identidade oficial com foto (RG ou CNH).</li>
              <li>CPF (se não estiver incluído no documento de identidade).</li>
              <li>Comprovante de residência emitido nos últimos 60 dias em seu nome (conta de água, luz, internet ou telefone).</li>
              <li>Certidão de Estado Civil (Certidão de Nascimento para solteiros, Certidão de Casamento ou Averbação de Divórcio).</li>
              <li>Carteira de Trabalho física ou digital (cópias/prints das páginas de identificação civil e contratos vigentes).</li>
              <li>Últimos 2 ou 3 contracheques (holerites) referentes ao mês atual e meses anteriores.</li>
              <li>Declaração de Imposto de Renda Pessoa Física (DIRPF) completa com recibo de entrega, caso você tenha sido obrigado a declarar.</li>
            </ul>
            <p>Se você for utilizar o seu <Link to="/fgts-minha-casa-minha-vida" className="text-primary hover:underline">saldo do FGTS para a entrada</Link>, o banco também poderá solicitar o Extrato do FGTS e uma cópia atualizada do seu número do PIS/NIS/PASEP.</p>

            <h2 id="lista-autonomo">Sou Autônomo ou MEI. O que preciso separar?</h2>
            <p className="font-semibold text-slate-800">
              No caso de autônomos ou empreendedores formais (MEI), a <Link to="/renda-minha-casa-minha-vida" className="text-primary hover:underline">comprovação de renda familiar</Link> é feita principalmente por extratos bancários de movimentação contínua e a Declaração de Imposto de Renda do exercício vigente.
            </p>
            <p>Além dos documentos gerais de identidade civil, residência e estado civil listados acima, você precisará providenciar:</p>
            <ul>
              <li><strong>Para o MEI:</strong> Certificado da Condição de Microempreendedor Individual (CCMEI), comprovantes de pagamento das taxas do DAS-MEI (referente aos últimos 6 meses) e Declaração Anual do Simples Nacional (DASN-SIMEI).</li>
              <li><strong>Movimentação Básica:</strong> Extratos originais da sua conta bancária (conta corrente com limites ou cheque especial preferencialmente) comprovando suas movimentações financeiras de entrada durante, pelo menos, os últimos 6 meses consecutivos.</li>
              <li><strong>Imposto de Renda (IRPF):</strong> Declaração Anual do Imposto de Renda Pessoal preenchida com todas as páginas, e acompanhada obrigatoriamente do recibo impresso. A Declaração serve para atestar os lucros auferidos e fortalecer os recebimentos provados no extrato.</li>
            </ul>

            <h2 id="aprovacao">A documentação garante minha aprovação?</h2>
            <p className="font-semibold text-slate-800">
              Não. Entregar toda a documentação solicitada não configura a aprovação automática do seu financiamento imobiliário. Os documentos são submetidos para o sistema da instituição financeira para análise de veracidade e risco.
            </p>
            <p>
              A análise considerará seu <Link to="/subsidio-minha-casa-minha-vida" className="text-primary hover:underline">enquadramento para o recebimento de subsídio</Link>, conferirá restrições cadastrais através de birôs de crédito e validará a capacidade de pagamento familiar e comprometimento da renda. É possível que, durante a avaliação de crédito ou emissão da pasta habitacional, o banco, a assessoria imobiliária ou a Caixa solicitem documentos ou certidões complementares para dar seguimento ao contrato de compra de imóvel em <Link to="/minha-casa-minha-vida-sao-goncalo" className="text-primary hover:underline">São Gonçalo</Link> ou <Link to="/minha-casa-minha-vida-itaborai" className="text-primary hover:underline">Itaboraí</Link>.
            </p>
            
            <div className="bg-orange-50 border border-orange-200 rounded-2xl p-6 sm:p-8 my-10" id="simulacao">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Descubra hoje se você pode financiar</h3>
                <p className="text-slate-700 max-w-xl mx-auto">
                  Realize uma simulação gratuita e deixe que façamos as contas da sua análise preliminar, sem burocracia.
                </p>
              </div>
              <div className="max-w-xl mx-auto shadow-lg rounded-2xl overflow-hidden">
                <LeadForm />
              </div>
            </div>

            <div className="mt-12 p-4 bg-slate-50 text-sm text-slate-500 rounded-lg border border-slate-100">
              <p className="mb-2"><strong>Nota Editorial:</strong> As regras e condições do Minha Casa Minha Vida podem ser atualizadas. A aprovação do financiamento, subsídio, uso do FGTS e demais condições dependem do enquadramento da família, do imóvel e da análise da instituição financeira.</p>
              <strong>Fontes consultadas:</strong> Caixa Econômica Federal e normativos do Ministério das Cidades. A relação é informativa e a instituição concedente poderá requisitar documentos extras aplicáveis à operação.
            </div>

          </div>
          
          <AuthorProfile />
          
        </article>
      </main>
      
      <Footer />
    </div>
  );
}
