import { Injectable } from '@angular/core';
import { Post } from '../models/post.model';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PostService {
  private posts: Post[] = [
    {
      id: 1,
      title: "Inteligência Artificial em 2025: As Tendências que Moldarão o Futuro",
      category: "Tecnologia",
      excerpt: "Descubra as principais tendências em IA e como elas estão transformando diversos setores...",
      image: "https://ibb.co/0ykqCN6R",
      date: "15 de Nov, 2025",
      author: "Lucas Silva",
      content: "A inteligência artificial continua evoluindo em velocidade acelerada. Em 2025, esperamos ver avanços significativos em modelos multimodais, computação quântica aplicada e sistemas de IA mais interpretáveis. As organizações estão investindo pesadamente em infraestrutura e treinamento de equipes para aproveitar essas oportunidades. A regulação também segue em pauta, com governos mundiais buscando equilibrar inovação com segurança.",
      comments: [
        { author: "Ana Costa", text: "Excelente análise! A IA está realmente transformando tudo." },
        { author: "Roberto Dias", text: "Concordo, mas ainda há preocupações com emprego. Ótimo artigo!" },
        { author: "Maria Santos", text: "Muito informativo. Voltarei para ler mais." }
      ]
    },
    {
      id: 2,
      title: "ENEM 2025: Dicas Essenciais para Sua Preparação",
      category: "Educação",
      excerpt: "Estratégias práticas e dicas valiosas para se preparar adequadamente para o ENEM 2025...",
      image: "https://ibb.co/C3SMXw5W",
      date: "12 de Nov, 2025",
      author: "Carolina Oliveira",
      content: "O ENEM 2025 chegará em breve. A preparação adequada é fundamental para obter bons resultados. Recomenda-se: estudar regularmente, fazer simulados, entender a estrutura das provas, cuidar da saúde mental e dormir bem antes das provas. A interdisciplinaridade é chave, então conecte conteúdos diferentes. Utilize recursos online, grupos de estudo e, se possível, aulas particulares. Lembre-se que consistência é mais importante que quantidade de estudo.",
      comments: [
        { author: "João Pedro", text: "Muito útil! Já estou seguindo essas dicas." },
        { author: "Fátima Lima", text: "Excelentes orientações para meus filhos." },
        { author: "Bruno Martins", text: "Ajudou muito na minha organização de estudo." }
      ]
    },
    {
      id: 3,
      title: "Entenda os Conflitos Geopolíticos Contemporâneos",
      category: "Geopolítica",
      excerpt: "Uma análise profunda sobre as tensões internacionais que definem nosso momento histórico...",
      image: "https://ibb.co/DfS8ZV76",
      date: "10 de Nov, 2025",
      author: "Professor Henrique",
      content: "Os conflitos geopolíticos contemporâneos refletem realinhamentos de poder global. As tensões entre superpotências, questões territoriais e competição por recursos naturais definem a agenda internacional. Compreender esses conflitos é essencial para qualquer cidadão informado. A mídia global tem papel crucial em como esses eventos são percebidos. Devemos buscar múltiplas perspectivas e fontes confiáveis para formar opiniões bem fundamentadas sobre essas questões complexas.",
      comments: [
        { author: "Marcos Alves", text: "Ótima perspectiva! Ajuda a entender melhor esses conflitos." },
        { author: "Sofia Pereira", text: "Análise equilibrada e informativa." },
        { author: "Rafael Santos", text: "Excelente artigo para estudar geopolítica." }
      ]
    },
    {
      id: 4,
      title: "Virgínia: Histórico, Política e Desenvolvimento Econômico",
      category: "América",
      excerpt: "Conheça mais sobre o estado da Virgínia, seu papel nos EUA e sua história fascinante...",
      image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&h=400&fit=crop",
      date: "08 de Nov, 2025",
      author: "David Foster",
      content: "Virgínia é um estado rico em história americana. Lar de presidentes e berço da revolução americana, possui uma economia diversificada e dinâmica. Sua localização próxima a Washington D.C. a torna um centro político importante. O estado é conhecido por tecnologia, defesa, turismo e agricultura. Hoje, Virgínia é hub de inovação com presença de grandes empresas de tecnologia e centros de pesquisa. O estado equilibra preservação histórica com desenvolvimento moderno de forma admirável.",
      comments: [
        { author: "Amanda Hayes", text: "Muito informativo sobre a história de Virgínia!" },
        { author: "Thomas Wright", text: "Excelente resumo econômico e político." },
        { author: "Eleanor Davis", text: "Adorei aprender mais sobre o estado!" }
      ]
    },
    {
      id: 5,
      title: "Vinícius Jr: A Joia da Coroa do Futebol Brasileiro",
      category: "Esportes",
      excerpt: "Conheça a trajetória impressionante de Vinícius Júnior no futebol europeu e mundial...",
      image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600&h=400&fit=crop",
      date: "05 de Nov, 2025",
      author: "Felipe Santos",
      content: "Vinícius Jr se consolidou como um dos melhores talentos do futebol mundial. Sua velocidade, habilidade técnica e determinação o tornam incomparável em campo. Atuando pelo Real Madrid, conquistou prêmios prestigiosos e se tornou referência para a nova geração de jogadores brasileiros. Sua ascensão inspira jovens atletas e reafirma a qualidade técnica do futebol brasileiro. Aos poucos conquista reconhecimento global e se prepara para maiores desafios internacionais.",
      comments: [
        { author: "Carlos Mendes", text: "Melhor jogador da atualidade! Que talento!" },
        { author: "Beatriz Costa", text: "Orgulho do futebol brasileiro!" },
        { author: "André Rocha", text: "Sua história de superação é inspiradora." }
      ]
    },
    {
      id: 6,
      title: "Sustentabilidade e Energia Renovável: O Caminho do Futuro",
      category: "Tecnologia",
      excerpt: "Descobra como a energia renovável está revolucionando a forma como vivemos...",
      image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1d?w=600&h=400&fit=crop",
      date: "01 de Nov, 2025",
      author: "Laura Machado",
      content: "A transição para energia renovável é imperativa. Painéis solares, turbinas eólicas e tecnologias de armazenamento estão se tornando mais acessíveis e eficientes. Muitos países estabelecem metas ambiciosas de neutralidade de carbono. As organizações e indivíduos estão reconhecendo que sustentabilidade é sinônimo de viabilidade econômica de longo prazo. Investir em energias renováveis significa investir no futuro do planeta.",
      comments: [
        { author: "Pedro Oliveira", text: "Futuro promissor para energias limpas!" },
        { author: "Claudia Silva", text: "Muito importante esse tema atualmente." },
        { author: "Gustavo Lima", text: "Ótima perspectiva sobre sustentabilidade!" }
      ]
    }
  ];

  getAllPosts(): Observable<Post[]> {
    return of(this.posts);
  }

  getPostById(id: number): Observable<Post | undefined> {
    const post = this.posts.find(p => p.id === id);
    return of(post);
  }

  getFeaturedPosts(): Observable<Post[]> {
    return of(this.posts.slice(0, 3));
  }
}

