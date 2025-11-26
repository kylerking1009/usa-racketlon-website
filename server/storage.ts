import type { 
  User, InsertUser, Event, NewsArticle, TournamentResult, GalleryImage 
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getEvents(): Promise<Event[]>;
  getEventById(id: string): Promise<Event | undefined>;
  getNews(): Promise<NewsArticle[]>;
  getNewsById(id: string): Promise<NewsArticle | undefined>;
  getResults(): Promise<TournamentResult[]>;
  getResultById(id: string): Promise<TournamentResult | undefined>;
  getGallery(): Promise<GalleryImage[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private events: Map<string, Event>;
  private news: Map<string, NewsArticle>;
  private results: Map<string, TournamentResult>;
  private gallery: Map<string, GalleryImage>;

  constructor() {
    this.users = new Map();
    this.events = new Map();
    this.news = new Map();
    this.results = new Map();
    this.gallery = new Map();
    this.seedData();
  }

  private seedData() {
    const sampleEvents: Event[] = [
      {
        id: "evt-fir-2026",
        title: "FIR Racketlon World Tour 2026",
        date: "2026-02-06",
        location: "Multiple Countries",
        venue: "Around the World",
        description: "The FIR Racketlon World Tour 2026 features tournaments across the globe including New Zealand, Hong Kong, Poland, Switzerland, Denmark, Turkey, Germany, Austria, Czech Republic, and more. Team USA players are invited to compete in these prestigious international events.",
        registrationUrl: "https://www.racketlon.net",
        status: "upcoming",
        imageUrl: "/assets/fir_world_tour_2026.jpeg",
        categories: ["World Tour", "International", "Multiple Events"],
      },
      {
        id: "evt-0",
        title: "NYC Racketlon Tournament",
        date: "2025-12-13",
        location: "New York, NY",
        venue: "400 W 61st, New York, NY 10023",
        description: "Join us for the NYC Racketlon Tournament! Open to all levels. $60 per person entry, with 50% discount for women. Tournament runs from 5:30 PM to 9:30 PM. Experience all four racket sports in one exciting evening!",
        registrationUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdHGshnJg0p3xNHNAEUKNzGiKILuW9vXmgZb35EEI1ZmgNePg/viewform",
        status: "registration_open",
        imageUrl: "/assets/IMG_7455_1764192516302.png",
        categories: ["Open", "All Levels"],
      },
      {
        id: "evt-quebec-2025",
        title: "Quebec Racketlon Tournament",
        date: "2025-09-23",
        endDate: "2025-09-24",
        location: "Quebec City, Canada",
        venue: "Quebec Sports Complex",
        description: "Join us for an exciting tournament in Quebec! Experience all four racket sports in a competitive yet friendly environment. Multiple categories available for all skill levels.",
        status: "past",
        imageUrl: "/images/tennis_player_action_c128ea0f.jpg",
        categories: ["Open", "Men's Elite", "Women's Elite", "Amateur"],
      },
      {
        id: "evt-1",
        title: "Massachusetts Racket Masters 2025",
        date: "2025-04-12",
        endDate: "2025-04-13",
        location: "Northampton, MA",
        venue: "Smith College Athletic Center",
        description: "Join us for the annual Massachusetts Racket Masters tournament! This World Tour event features players from across the Northeast competing in all skill categories. Registration includes lunch on both days.",
        registrationUrl: "https://fir.tournamentsoftware.com",
        status: "past",
        imageUrl: "/images/table_tennis_player__f4c21479.jpg",
        categories: ["Men's Elite", "Women's Elite", "Men's Amateur", "Women's Amateur", "Mixed Doubles"],
      },
      {
        id: "evt-2",
        title: "NYC Racketlon Fun Day",
        date: "2025-05-10",
        location: "New York, NY",
        venue: "Brooklyn Racquet Club",
        description: "A casual introduction to racketlon for players of all levels. Free entry for women! Perfect for first-timers wanting to experience all four sports in a friendly, low-pressure environment.",
        status: "past",
        imageUrl: "/images/badminton_player_act_fcb19431.jpg",
        categories: ["Open", "Beginners"],
      },
      {
        id: "evt-3",
        title: "Portland Open 2025",
        date: "2025-06-21",
        endDate: "2025-06-22",
        location: "Portland, OR",
        venue: "Multnomah Athletic Club",
        description: "The Pacific Northwest's premier racketlon event returns! Two days of competition with players from across the West Coast.",
        status: "past",
        imageUrl: "/images/squash_player_racket_a2f1fec0.jpg",
        categories: ["Men's Elite", "Women's Open", "Seniors 50+", "Mixed Doubles"],
      },
      {
        id: "evt-4",
        title: "Swarthmore Summer Camp",
        date: "2025-07-14",
        endDate: "2025-07-18",
        location: "Swarthmore, PA",
        venue: "Swarthmore College",
        description: "A week-long racketlon training camp for players looking to improve their skills across all four sports. Expert coaching and match play included.",
        status: "past",
        imageUrl: "/images/sports_team_group_ce_ec64e4f8.jpg",
        categories: ["Training Camp"],
      },
      {
        id: "evt-5",
        title: "FIR World Championships 2025",
        date: "2025-07-28",
        endDate: "2025-08-03",
        location: "Rotterdam, Netherlands",
        venue: "Rotterdam Sport Center",
        description: "The pinnacle of racketlon competition. Team USA will compete against the world's best in both individual and team events.",
        registrationUrl: "https://fir.tournamentsoftware.com",
        status: "past",
        imageUrl: "/assets/fir_world_team.jpeg",
        categories: ["World Championships", "Nations Cup"],
      },
      {
        id: "evt-6",
        title: "Smith College World Tour Event 2024",
        date: "2024-10-15",
        endDate: "2024-10-16",
        location: "Northampton, MA",
        venue: "Smith College Athletic Center",
        description: "A successful World Tour event featuring players from across the Americas.",
        status: "past",
        imageUrl: "/images/tennis_player_action_64b0566d.jpg",
        categories: ["Men's Elite", "Women's Elite", "Amateur"],
      },
      {
        id: "evt-7",
        title: "NYC Fall Open 2024",
        date: "2024-09-21",
        location: "New York, NY",
        venue: "Manhattan Racquet Club",
        description: "A great fall tournament with strong local participation.",
        status: "past",
        imageUrl: "/images/badminton_player_act_5c1f9376.jpg",
        categories: ["Open", "Beginners"],
      },
    ];

    const sampleNews: NewsArticle[] = [
      {
        id: "news-1",
        title: "Team USA Makes Historic World Cup Debut in Rotterdam",
        excerpt: "World Championships 2025 - Team USA Debuts in the World Cup! Our largest contingent had a blast in Rotterdam with an incredible victory over Switzerland!",
        content: "World Championships 2025 - Team USA Debuts in the World Cup! We sent our largest contingent to Rotterdam and everyone had a blast! One of our teams pulled off a miraculous win over Switzerland, winning by a single point, 143-142 - every point truly counts! Thanks to the heroics of our youngest player, Kyler! The special moment was captured by his Dad.",
        date: "2025-08-03",
        author: "USA Racketlon",
        imageUrl: "/assets/fir_team_photo.jpeg",
        tags: ["World Cup", "Team USA", "International"],
      },
      {
        id: "news-zain",
        title: "Player Spotlight: Zain",
        excerpt: "Meet one of Team USA's top players! Learn about Zain's journey in racketlon and what makes him a standout competitor.",
        content: "Zain is one of Team USA's brightest stars in racketlon. With dedication to excellence across all four sports - table tennis, badminton, squash, and tennis - Zain has consistently performed at the highest levels of national and international competition. His versatility and competitive spirit exemplify what it takes to succeed in this unique sport. Keep hitting those balls and birdies!",
        date: "2025-11-26",
        author: "USA Racketlon",
        imageUrl: "/images/squash_player_racket_d0ec15f6.jpg",
        tags: ["Player Spotlight", "Team USA", "Elite"],
      },
      {
        id: "news-2",
        title: "Joanne and Steph Claim Bronze at Doubles World Championships",
        excerpt: "US #1 and #2 ranked women capture bronze medal in elite doubles competition in London.",
        content: "American players Joanne and Steph delivered an outstanding performance at the Racketlon Doubles World Championships, securing the bronze medal in the Women's Elite category. This marks another significant achievement for USA Racketlon on the international stage and demonstrates the growing competitiveness of American players.",
        date: "2024-11-15",
        author: "USA Racketlon",
        imageUrl: "/images/tennis_player_action_c128ea0f.jpg",
        tags: ["Doubles", "World Championships", "Bronze Medal"],
      },
      {
        id: "news-3",
        title: "Smith College Hosts Successful World Tour Event",
        excerpt: "The Northampton tournament drew players from across the Americas for a weekend of high-level competition.",
        content: "Smith College in Northampton, Massachusetts, played host to a successful World Tour event that attracted players from across the United States, Canada, and beyond. The tournament featured competition in multiple categories and showcased the growing popularity of racketlon in the Northeast.",
        date: "2024-10-17",
        author: "USA Racketlon",
        imageUrl: "/images/table_tennis_player__19c111e9.jpg",
        tags: ["World Tour", "Smith College", "Tournament"],
      },
      {
        id: "news-4",
        title: "Wesleyan University Offers Racketlon for Credit",
        excerpt: "Students can now earn academic credit while learning all four racket sports at Wesleyan University.",
        content: "In a first for American higher education, Wesleyan University now offers racketlon as a for-credit physical education course. Students learn all four sports while competing against classmates in a fun, educational environment. This initiative is part of USA Racketlon's effort to introduce the sport to younger generations.",
        date: "2024-09-05",
        author: "USA Racketlon",
        imageUrl: "/images/squash_player_racket_d0ec15f6.jpg",
        tags: ["Education", "Wesleyan", "Youth Development"],
      },
      {
        id: "news-5",
        title: "2025 Tournament Calendar Announced",
        excerpt: "USA Racketlon releases the schedule for the upcoming season with events across the country.",
        content: "The 2025 tournament calendar is now available! This year features more events than ever, with tournaments in Massachusetts, New York, Pennsylvania, Oregon, and more. Whether you're looking for a local fun day or a World Tour competition, there's something for everyone.",
        date: "2024-12-01",
        author: "USA Racketlon",
        imageUrl: "/images/sports_tournament_co_b502b13b.jpg",
        tags: ["Calendar", "Tournaments", "2025 Season"],
      },
    ];

    const sampleResults: TournamentResult[] = [
      {
        id: "res-1",
        eventId: "evt-6",
        eventTitle: "Smith College World Tour Event 2024",
        date: "2024-10-16",
        location: "Northampton, MA",
        category: "Men's Elite",
        matches: [
          {
            player1: "Michael Chen",
            player2: "David Wilson",
            scores: {
              tableTennis: { player1: 21, player2: 15 },
              badminton: { player1: 18, player2: 21 },
              squash: { player1: 21, player2: 17 },
              tennis: { player1: 21, player2: 14 },
            },
            total: { player1: 81, player2: 67 },
            winner: "player1",
          },
          {
            player1: "James Rodriguez",
            player2: "Michael Chen",
            scores: {
              tableTennis: { player1: 19, player2: 21 },
              badminton: { player1: 21, player2: 18 },
              squash: { player1: 17, player2: 21 },
              tennis: { player1: 15, player2: 21 },
            },
            total: { player1: 72, player2: 81 },
            winner: "player2",
          },
        ],
      },
      {
        id: "res-2",
        eventId: "evt-6",
        eventTitle: "Smith College World Tour Event 2024",
        date: "2024-10-16",
        location: "Northampton, MA",
        category: "Women's Elite",
        matches: [
          {
            player1: "Joanne Miller",
            player2: "Steph Williams",
            scores: {
              tableTennis: { player1: 21, player2: 18 },
              badminton: { player1: 19, player2: 21 },
              squash: { player1: 21, player2: 16 },
              tennis: { player1: 18, player2: 21 },
            },
            total: { player1: 79, player2: 76 },
            winner: "player1",
          },
        ],
      },
      {
        id: "res-3",
        eventId: "evt-7",
        eventTitle: "NYC Fall Open 2024",
        date: "2024-09-21",
        location: "New York, NY",
        category: "Open",
        matches: [
          {
            player1: "Robert Taylor",
            player2: "Chris Anderson",
            scores: {
              tableTennis: { player1: 21, player2: 12 },
              badminton: { player1: 21, player2: 19 },
              squash: { player1: 18, player2: 21 },
              tennis: { player1: 21, player2: 17 },
            },
            total: { player1: 81, player2: 69 },
            winner: "player1",
          },
          {
            player1: "Sarah Johnson",
            player2: "Emily Davis",
            scores: {
              tableTennis: { player1: 15, player2: 21 },
              badminton: { player1: 21, player2: 18 },
              squash: { player1: 21, player2: 14 },
              tennis: { player1: 19, player2: 21 },
            },
            total: { player1: 76, player2: 74 },
            winner: "player1",
          },
        ],
      },
      {
        id: "res-quebec-1",
        eventId: "evt-quebec-2025",
        eventTitle: "Quebec Racketlon Tournament",
        date: "2025-09-23",
        location: "Quebec City, Canada",
        category: "U14 Singles",
        matches: [
          {
            player1: "Kyler King",
            player2: "Other Player",
            scores: {
              tableTennis: { player1: 21, player2: 16 },
              badminton: { player1: 21, player2: 14 },
              squash: { player1: 21, player2: 12 },
              tennis: { player1: 21, player2: 15 },
            },
            total: { player1: 84, player2: 57 },
            winner: "player1",
          },
        ],
      },
      {
        id: "res-quebec-2",
        eventId: "evt-quebec-2025",
        eventTitle: "Quebec Racketlon Tournament",
        date: "2025-09-23",
        location: "Quebec City, Canada",
        category: "Men's Division C Singles",
        matches: [
          {
            player1: "Leon King",
            player2: "Other Player",
            scores: {
              tableTennis: { player1: 21, player2: 18 },
              badminton: { player1: 21, player2: 17 },
              squash: { player1: 21, player2: 14 },
              tennis: { player1: 21, player2: 16 },
            },
            total: { player1: 84, player2: 65 },
            winner: "player1",
          },
        ],
      },
      {
        id: "res-quebec-3",
        eventId: "evt-quebec-2025",
        eventTitle: "Quebec Racketlon Tournament",
        date: "2025-09-24",
        location: "Quebec City, Canada",
        category: "Men's Division C Doubles",
        matches: [
          {
            player1: "Kyler King & Leon King",
            player2: "Other Team",
            scores: {
              tableTennis: { player1: 21, player2: 14 },
              badminton: { player1: 21, player2: 16 },
              squash: { player1: 21, player2: 12 },
              tennis: { player1: 21, player2: 17 },
            },
            total: { player1: 84, player2: 59 },
            winner: "player1",
          },
        ],
      },
      {
        id: "res-quebec-4",
        eventId: "evt-quebec-2025",
        eventTitle: "Quebec Racketlon Tournament",
        date: "2025-09-24",
        location: "Quebec City, Canada",
        category: "Mixed Doubles Division B",
        matches: [
          {
            player1: "Andy Stenson & Partner",
            player2: "Other Team",
            scores: {
              tableTennis: { player1: 21, player2: 19 },
              badminton: { player1: 18, player2: 21 },
              squash: { player1: 21, player2: 16 },
              tennis: { player1: 19, player2: 21 },
            },
            total: { player1: 79, player2: 77 },
            winner: "player2",
          },
        ],
      },
    ];

    const sampleGallery: GalleryImage[] = [
      {
        id: "img-1",
        url: "/assets/racketlon_gallery_1.jpeg",
        caption: "Team USA at the FIR World Championships 2025 in Rotterdam",
        eventId: "evt-5",
        eventName: "FIR World Championships 2025",
        date: "2025-08-03",
      },
      {
        id: "img-2",
        url: "/assets/racketlon_gallery_2.jpeg",
        caption: "International match action at the World Championships",
        eventId: "evt-5",
        eventName: "FIR World Championships 2025",
        date: "2025-08-03",
      },
      {
        id: "img-3",
        url: "/assets/racketlon_gallery_3.jpeg",
        caption: "Player focus during championship competition",
        eventId: "evt-5",
        eventName: "FIR World Championships 2025",
        date: "2025-08-03",
      },
      {
        id: "img-4",
        url: "/assets/racketlon_gallery_4.jpeg",
        caption: "Squash court action at the championships",
        eventId: "evt-5",
        eventName: "FIR World Championships 2025",
        date: "2025-08-03",
      },
      {
        id: "img-5",
        url: "/assets/racketlon_gallery_5.jpeg",
        caption: "Tennis match during championship play",
        eventId: "evt-5",
        eventName: "FIR World Championships 2025",
        date: "2025-08-03",
      },
      {
        id: "img-6",
        url: "/assets/racketlon_gallery_6.jpeg",
        caption: "Team members sharing a moment during the competition",
        eventId: "evt-5",
        eventName: "FIR World Championships 2025",
        date: "2025-08-03",
      },
      {
        id: "img-7",
        url: "/assets/racketlon_gallery_7.jpeg",
        caption: "Table tennis match at the World Championships",
        eventId: "evt-5",
        eventName: "FIR World Championships 2025",
        date: "2025-08-03",
      },
    ];

    sampleEvents.forEach(event => this.events.set(event.id, event));
    sampleNews.forEach(article => this.news.set(article.id, article));
    sampleResults.forEach(result => this.results.set(result.id, result));
    sampleGallery.forEach(image => this.gallery.set(image.id, image));
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getEvents(): Promise<Event[]> {
    return Array.from(this.events.values()).sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }

  async getEventById(id: string): Promise<Event | undefined> {
    return this.events.get(id);
  }

  async getNews(): Promise<NewsArticle[]> {
    return Array.from(this.news.values()).sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }

  async getNewsById(id: string): Promise<NewsArticle | undefined> {
    return this.news.get(id);
  }

  async getResults(): Promise<TournamentResult[]> {
    return Array.from(this.results.values()).sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }

  async getResultById(id: string): Promise<TournamentResult | undefined> {
    return this.results.get(id);
  }

  async getGallery(): Promise<GalleryImage[]> {
    return Array.from(this.gallery.values()).sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }
}

export const storage = new MemStorage();
