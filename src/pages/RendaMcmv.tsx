import { Helmet } from 'react-helmet-async';
import Header from '../components/Header';
import Footer from '../components/Footer';
import LeadForm from '../components/LeadForm';
import ArticleMeta from '../components/ArticleMeta';
import AuthorProfile from '../components/AuthorProfile';
import { Link } from 'react-router-dom';

export default function RendaMcmv() {
  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-accent selection:text-white">
      <Helmet>
        <title>Faixas de Renda do Minha Casa Minha Vida 2027: Qual É a Sua?</title>
        <meta name="author" content="Market Local Digital" />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <meta name="description" content="De R$ 3.200 a R$ 13.000: descubra em qual faixa do MCMV a sua família entra, o valor máximo do imóvel e os juros de cada uma." />
        <link rel="canonical" href="https://queromeumcmv.com.br/renda-minha-casa-minha-vida" />
        <meta property="og:site_name" content="Quero Meu MCMV" />
        <meta property="og:locale" content="pt_BR" />
        <meta property="og:title" content="Faixas de Renda do Minha Casa Minha Vida 2027: Qual É a Sua?" />
        <meta property="og:description" content="De R$ 3.200 a R$ 13.000: descubra em qual faixa do MCMV a sua família entra, o valor máximo do imóvel e os juros de cada uma." />
        <meta property="og:url" content="https://queromeumcmv.com.br/renda-minha-casa-minha-vida" />
        <meta property="og:type" content="article" />
        <meta property="og:image" content="https://queromeumcmv.com.br/capa-site-quero-meu-mcmv-open-graph.webp" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Faixas de Renda do Minha Casa Minha Vida 2027: Qual É a Sua?" />
        <meta name="twitter:description" content="De R$ 3.200 a R$ 13.000: descubra em qual faixa do MCMV a sua família entra, o valor máximo do imóvel e os juros de cada uma." />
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
              "itemListElement": [{"@type":"ListItem","position":1,"name":"Início","item":"https://queromeumcmv.com.br/"}, {"@type":"ListItem","position":2,"name":"Renda MCMV","item":"https://queromeumcmv.com.br/renda-minha-casa-minha-vida"}]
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
          "mainEntity": [{"@type":"Question","name":"Qual a renda máxima para o Minha Casa Minha Vida em 2027?","acceptedAnswer":{"@type":"Answer","text":"A renda bruta familiar mensal máxima é de R$ 8.000 para o Grupo 3. Famílias com renda acima desse limite não se enquadram no programa."}}, {"@type":"Question","name":"Posso fazer composição de renda no MCMV?","acceptedAnswer":{"@type":"Answer","text":"Sim. É possível somar a renda de até 3 pessoas da mesma família (cônjuge, companheiro ou parente de 1º grau) para aumentar a capacidade de financiamento."}}, {"@type":"Question","name":"Renda informal conta no Minha Casa Minha Vida?","acceptedAnswer":{"@type":"Answer","text":"Sim. Trabalhadores informais e autônomos podem comprovar renda por meio de extratos bancários, declaração de IR ou declaração do sindicato da categoria."}}]
        })}</script>
      </Helmet>
      
      <Header />
      
      <main className="flex-grow bg-slate-50 py-12">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 tracking-tight">
            Faixas de renda do Minha Casa Minha Vida 2027: em qual a sua família entra?
          </h1>
          
          <ArticleMeta date="25 de Novembro de 2027" />

          <aside className="not-prose my-6 rounded-xl border-l-4 border-primary bg-blue-50 p-5 answer-box" aria-label="Resposta rápida">
            <p className="text-sm font-bold uppercase tracking-wide text-primary mb-1">Resposta rápida</p>
            <p className="text-slate-800 leading-relaxed">Em 2027 o Minha Casa Minha Vida atende famílias com renda bruta mensal de até R$ 13.000, em 4 faixas: Faixa 1 até R$ 3.200, Faixa 2 até R$ 5.000, Faixa 3 até R$ 9.600 e Faixa 4 até R$ 13.000. Quanto menor a faixa, menores os juros, e só as Faixas 1 e 2 recebem subsídio. Vale a renda somada de quem vai comprar junto.</p>
          </aside>

          
          <div className="prose prose-slate max-w-none prose-headings:font-bold prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4 prose-p:text-slate-700 prose-p:leading-relaxed">
            
            <h2 id="renda-bruta">O que é a Renda Bruta Familiar?</h2>
            <p className="font-semibold text-lg text-slate-800">
              A renda bruta familiar é a soma do salário de todas as pessoas que vão participar do contrato de financiamento, considerando o valor sem os descontos (como INSS ou imposto de renda).
            </p>
            <p>
              É este valor total que a Caixa Econômica Federal e o Governo utilizam para analisar o seu perfil de crédito, determinar a faixa em que você se enquadra no <Link to="/financiamento-minha-casa-minha-vida" className="text-primary hover:underline">programa Minha Casa Minha Vida</Link> e estipular as taxas de juros que você irá pagar. Benefícios sociais, como o Bolsa Família e o auxílio-doença, não entram neste cálculo.
            </p>

            <h2 id="composicao">Posso juntar renda com outra pessoa?</h2>
            <p className="font-semibold text-slate-800">
              Sim! O programa permite a composição de renda. Você pode unir o seu salário com o de seu cônjuge, parceiro, pais, filhos, irmãos ou até amigos, desde que as pessoas não possuam restrições no CPF.
            </p>
            <p>
              Juntar a renda aumenta a capacidade de pagamento familiar aos olhos do banco. Isso costuma aumentar o valor liberado para o empréstimo, facilitando a compra de imóveis em faixas de valor mais atrativas em <Link to="/minha-casa-minha-vida-sao-goncalo" className="text-primary hover:underline">São Gonçalo</Link> e <Link to="/minha-casa-minha-vida-itaborai" className="text-primary hover:underline">Itaboraí</Link>.
            </p>
            <p>
              Contudo, preste atenção: a soma total vai ditar a faixa que você estará. Se a soma das rendas superar o teto de isenções do programa, você poderá ter o <Link to="/subsidio-minha-casa-minha-vida" className="text-primary hover:underline">subsídio reduzido</Link>. A idade do participante mais velho também definirá o prazo máximo do financiamento.
            </p>

            <h2 id="faixas">Quais são as faixas de renda do Minha Casa Minha Vida?</h2>
            <p className="font-semibold text-slate-800">
              Para as áreas urbanas, o programa habitacional organiza as famílias em faixas principais, baseadas na renda bruta mensal familiar.
            </p>
            <ul>
              <li><strong>Faixa 1:</strong> Renda familiar bruta mensal de até R$ 3.200,00. Garante acesso aos maiores valores de subsídio governamental e às taxas de juros mais acessíveis do mercado.</li>
              <li><strong>Faixa 2:</strong> Renda familiar bruta mensal de R$ 3.200,01 até R$ 5.000,00. Possui taxas de juros atrativas e também possibilita acesso a subsídios/descontos na linha financiada.</li>
              <li><strong>Faixa 3:</strong> Renda familiar bruta mensal de R$ 5.000,01 até R$ 9.600,00. Embora geralmente não conte com subsídios na entrada para essa faixa, garante o benefício de acesso a taxas de juros mais baixas que a média das modalidades convencionais.</li>
              <li><strong>MCMV Classe Média:</strong> A linha financiada do Minha Casa Minha Vida atende agora famílias com renda familiar de até R$ 13.000,00, observadas as regras e condições da modalidade.</li>
            </ul>

            <h2 id="autonomos">Sou autônomo ou MEI. Consigo financiar?</h2>
            <p className="font-semibold text-slate-800">
              Sim! Autônomos, empreendedores individuais (MEI) e profissionais liberais têm acesso ao Minha Casa Minha Vida normalmente. O processo de análise requer apenas que você comprove sua movimentação e capacidade financeira.
            </p>
            <p>
              A diferença está apenas na documentação. Em vez de apresentar um contracheque, a análise de crédito é feita cruzando informações do Imposto de Renda, extratos bancários de movimentação recente e pagamentos de contribuições (como o DAS do MEI). <Link to="/documentos-minha-casa-minha-vida" className="text-primary hover:underline">Saiba mais sobre a documentação exigida</Link>.
            </p>

            <div className="bg-orange-50 border border-orange-200 rounded-2xl p-6 sm:p-8 my-10" id="simulacao">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Vamos analisar a sua capacidade de compra?</h3>
                <p className="text-slate-700 max-w-xl mx-auto">
                  Descubra qual é a sua faixa e as condições liberadas preenchendo algumas informações simples. Faremos a simulação gratuitamente.
                </p>
              </div>
              <div className="max-w-xl mx-auto shadow-lg rounded-2xl overflow-hidden">
                <LeadForm />
              </div>
            </div>

            <div className="mt-12 p-4 bg-slate-50 text-sm text-slate-500 rounded-lg border border-slate-100">
              <p className="mb-2"><strong>Nota Editorial:</strong> As regras e condições do Minha Casa Minha Vida podem ser atualizadas. A aprovação do financiamento, subsídio, uso do FGTS e demais condições dependem do enquadramento da família, do imóvel e da análise da instituição financeira.</p>
              <strong>Fontes consultadas:</strong> <a href="https://www.gov.br/cidades/pt-br" target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-700">Ministério das Cidades</a> (Portaria MCID nº 333, de 30 de março de 2027) e regras oficiais da linha financiada.
            </div>

          </div>
          
          <AuthorProfile />
          
        </article>
      </main>
      
      <Footer />
    </div>
  );
}
