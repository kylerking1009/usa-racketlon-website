import type { 
  User, InsertUser, Event, NewsArticle, TournamentResult, GalleryImage, Partner 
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
  getPartners(): Promise<Partner[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private events: Map<string, Event>;
  private news: Map<string, NewsArticle>;
  private results: Map<string, TournamentResult>;
  private gallery: Map<string, GalleryImage>;
  private partners: Map<string, Partner>;

  constructor() {
    this.users = new Map();
    this.events = new Map();
    this.news = new Map();
    this.results = new Map();
    this.gallery = new Map();
    this.partners = new Map();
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
        imageUrl: "/assets/IMG_7460_1764199448966.jpeg",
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
        description: "Three team members represented the USA in the Canadian racketlon tournament, the only event that replaces squash with pickleball.\n\nResults:\n✅ Kyler King - Gold in U14 Singles\n✅ Leon King - Gold in Men's Division C Singles\n✅ Kyler King & Leon King - Gold in Men's Division C Doubles\n✅ Andy Stenson - Silver in Mixed Doubles Division B",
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
        imageUrl: "/images/table_tennis_player__f4c21479.jpg",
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
      {
        id: "evt-past-1",
        title: "Women's Singles Tournament",
        date: "2025-01-00",
        location: "New York, NY",
        venue: "NYC Racquet Club",
        description: "Women's singles racketlon competition in New York.",
        status: "past",
        imageUrl: "/images/tennis_player_action_64b0566d.jpg",
        categories: ["Women's Elite"],
      },
      {
        id: "evt-past-2",
        title: "Singles and Doubles Tournament",
        date: "2024-10-15",
        location: "New York, NY",
        venue: "NYC Racquet Club",
        description: "Combined singles and doubles racketlon tournament.",
        status: "past",
        imageUrl: "/images/badminton_player_act_fcb19431.jpg",
        categories: ["Open", "Doubles"],
      },
      {
        id: "evt-past-3",
        title: "Smith College Tournament - World Tour",
        date: "2024-04-15",
        location: "Northampton, MA",
        venue: "Smith College Athletic Center",
        description: "Official FIR World Tour event at Smith College featuring elite competition.",
        status: "past",
        imageUrl: "/images/table_tennis_player__f4c21479.jpg",
        categories: ["World Tour", "Elite"],
      },
      {
        id: "evt-past-4",
        title: "Winter Classic Doubles Tournament",
        date: "2024-03-15",
        location: "New York, NY",
        venue: "NYC Racquet Club",
        description: "Winter doubles tournament in New York.",
        status: "past",
        imageUrl: "/images/squash_player_racket_a2f1fec0.jpg",
        categories: ["Doubles"],
      },
      {
        id: "evt-past-5",
        title: "Winter Classic Singles Tournament",
        date: "2024-01-15",
        location: "New York, NY",
        venue: "NYC Racquet Club",
        description: "Winter singles racketlon tournament.",
        status: "past",
        imageUrl: "/images/badminton_player_act_5c1f9376.jpg",
        categories: ["Singles"],
      },
      {
        id: "evt-past-6",
        title: "Drummondville Racketlon Tournament",
        date: "2023-09-15",
        location: "Drummondville, Quebec",
        venue: "Drummondville Sports Complex",
        description: "Tournament in Quebec, Canada.",
        status: "past",
        imageUrl: "/images/tennis_player_action_c128ea0f.jpg",
        categories: ["Open"],
      },
      {
        id: "evt-past-7",
        title: "Swarthmore Racketlon Camp",
        date: "2023-07-15",
        endDate: "2023-07-18",
        location: "Swarthmore, PA",
        venue: "Swarthmore College",
        description: "Summer racketlon training camp at Swarthmore College.",
        status: "past",
        imageUrl: "/images/table_tennis_player__19c111e9.jpg",
        categories: ["Training Camp", "Youth"],
      },
      {
        id: "evt-past-8",
        title: "Women's Racketlon Night",
        date: "2023-03-15",
        location: "New York, NY",
        venue: "NYC Racquet Club",
        description: "Special women's racketlon event in New York.",
        status: "past",
        imageUrl: "/images/badminton_player_act_fcb19431.jpg",
        categories: ["Women's"],
      },
      {
        id: "evt-past-9",
        title: "Tri Racket Dubs Tourney",
        date: "2022-10-15",
        location: "New York, NY",
        venue: "NYC Racquet Club",
        description: "Doubles tournament in New York.",
        status: "past",
        imageUrl: "/images/squash_player_racket_d0ec15f6.jpg",
        categories: ["Doubles"],
      },
      {
        id: "evt-past-10",
        title: "Summer Battle of the Rackets",
        date: "2022-08-15",
        location: "Syracuse, NY",
        venue: "Elevate Fitness",
        description: "Summer racketlon competition at Elevate Fitness in Syracuse.",
        status: "past",
        imageUrl: "/images/tennis_player_action_64b0566d.jpg",
        categories: ["Open"],
      },
      {
        id: "evt-past-11",
        title: "NYC Outdoor Doubles Battle",
        date: "2022-07-15",
        location: "New York, NY",
        venue: "NYC Outdoor Facilities",
        description: "Outdoor doubles racketlon tournament in New York.",
        status: "past",
        imageUrl: "/images/badminton_player_act_5c1f9376.jpg",
        categories: ["Doubles", "Outdoor"],
      },
      {
        id: "evt-past-12",
        title: "Tri Racket Dubs Tourney",
        date: "2022-05-15",
        location: "New York, NY",
        venue: "NYC Racquet Club",
        description: "Doubles tournament in New York.",
        status: "past",
        imageUrl: "/images/squash_player_racket_a2f1fec0.jpg",
        categories: ["Doubles"],
      },
      {
        id: "evt-past-13",
        title: "Granby Racketlon",
        date: "2022-02-15",
        location: "Montreal, Canada",
        venue: "Granby Racquet Club",
        description: "Racketlon tournament in the Montreal area.",
        status: "past",
        imageUrl: "/images/table_tennis_player__f4c21479.jpg",
        categories: ["Open"],
      },
      {
        id: "evt-past-14",
        title: "Frozen Rackets Tournament",
        date: "2022-01-15",
        location: "Syracuse, NY",
        venue: "Elevate Fitness",
        description: "Winter racketlon tournament at Elevate Fitness.",
        status: "past",
        imageUrl: "/images/badminton_player_act_fcb19431.jpg",
        categories: ["Winter"],
      },
    ];

    const sampleNews: NewsArticle[] = [
      {
        id: "newsletter-aug-2025",
        title: "August 2025 Newsletter - Zain Magdon-Ismail Player Spotlight",
        excerpt: "Hope everyone has been enjoying a lovely summer! Read about our star player Zain's incredible journey through racquet sports.",
        content: "Hope everyone has been enjoying a lovely summer!\n\nNEWS AND UPCOMING EVENTS:\n\nWorld Championships 2025 – Team USA Debuts in the World Cup! Our largest contingent had a blast in Rotterdam with an incredible victory over Switzerland!\n\nUpcoming Events:\n- NYC Racketlon Fun Day - Free entry for women!\n- Tournament in Quebec, Canada (September 23-24th)\n- World Tour events in the Canary Islands, Prague and Mumbai!\n\nPlayer Spotlight – Zain Magdon-Ismail: Zain grew up in Albany, NY, where racquet sports weren't just hobbies—they were a way of life. His dad was a national-level badminton player and near-pro in squash. He started playing tennis at age five, then returned to badminton and squash more seriously in college. Now he plays singles #2 in badminton, continues training in squash, and is an emerging star in Racketlon. Despite excellence across four sports, table tennis remains his Achilles' heel! His goal: the U21 World Junior Championships. Keep hitting those balls and birdies!",
        date: "2025-08-13",
        author: "USA Racketlon",
        imageUrl: "/assets/IMG_7469_1764199083405.jpeg",
        tags: ["Newsletter", "Player Spotlight", "Zain", "World Championships"],
      },
      {
        id: "newsletter-dec-2024",
        title: "December 2024 Newsletter - Happy Holidays!",
        excerpt: "Hope everyone had a lovely year full of racket sports and are enjoying the holiday season!",
        content: "Hello!\n\nHope everyone had a lovely year full of racket sports and are enjoying the holiday season!\n\n1) To find the latest news on the USA Racketlon circuit, check out our Instagram and website\n\n2) If you are keen to attend an international event, they are open to all ages/levels! Let us know if you want to compete for TEAM USA at the World Championships in 2025. We would love to send 3 squads to Rotterdam!\n\nUpcoming Events:\n- NYC Women's Singles Racketlon Tournament on Saturday 1/11/25\n- NYC Junior Racketlon Fun Day in Q1\n- Future Tournaments in Canada, Smith College, Stanford University and The MAC club in Portland, Oregon are in the works!\n\n2024 Highlights:\n- Two National Team Squads at World's and our best ever finish!\n- Frequent NYC events + socials for all levels\n- Smith Success! Tournament back at Smith College\n- Swarthmore College Racketlon Junior Camps\n- World Tour Success - TEAM USA has been traveling the world picking up medals in Switzerland, Denmark, France, Norway, India and Lanzarote!\n\nHappy Holidays!",
        date: "2024-12-23",
        author: "USA Racketlon",
        imageUrl: "/assets/IMG_7476_1764199119321.jpeg",
        tags: ["Newsletter", "Holidays", "2024 Highlights"],
      },
      {
        id: "newsletter-july-2024",
        title: "July 2024 Newsletter - Smith College Tournament Success",
        excerpt: "Hope everyone is enjoying summer and squeezing in lots of racket sports!",
        content: "Hello!\n\nHope everyone is enjoying summer and squeezing in lots of racket sports!\n\nRecent Highlights:\n- Smith Success! It was awesome to have a tournament back at Smith College after being away for a few years. There was a large turnout of players from the US and Canada!\n- Swarthmore College Racketlon Junior Camp\n- World Tour Success - TEAM USA has been traveling the world picking up medals in Switzerland, Denmark and France!\n\nUpcoming:\n- TEAM USA is sending two squads to compete in Europe at the end of July!\n- Upcoming NYC Racketlon Events – 8/14 NYC Squash Night @412 Squash Association, Women's Night + Junior Fun Day (Dates TBD)!\n- Canadian Swing – check out upcoming events in Ottawa and Drummondville\n- A Stanford University tournament is in the works!\n\nAs always, stay in touch and let us know about any events in your area!",
        date: "2024-07-20",
        author: "USA Racketlon",
        imageUrl: "/assets/IMG_7477_1764199136885.jpeg",
        tags: ["Newsletter", "Smith College", "World Tour"],
      },
      {
        id: "newsletter-april-2024",
        title: "April 2024 Newsletter - Andrew Leung Player Spotlight",
        excerpt: "Hope everyone has been enjoying a great 2024 full of racket sports! Meet Andrew Leung, one of our best talents.",
        content: "Hello,\n\nHope everyone has been enjoying a great 2024 full of racket sports!\n\nPlayer Spotlight – Andrew Leung: Andrew was born and raised in Brooklyn, New York. He fell in love with tennis at a street fair and competed across NYC. At 12, he discovered squash and became hooked by the speed, angles, and tactics. He played on his high school varsity team and later for Amherst College. After meeting Patrick Moran, he was introduced to Racketlon and played his first tournament in 2022 at Smith College. He's been an active TEAM USA member ever since, competing on the European circuit and helping Team USA achieve a 3rd place finish at the World Team Championships!\n\nKey Highlights:\n- World Championships Success in London and Rotterdam! Team USA's best ever finish in the team event!\n- Racketlon Summer Camps at Swarthmore and college credit classes at Wesleyan!\n- NYC community growing with recurring events!\n- Slots available for World Tour event at Smith College!\n\nAs always, stay in touch and let us know about any events in your area!",
        date: "2024-04-01",
        author: "USA Racketlon",
        imageUrl: "/assets/IMG_7475_1764198924104.jpeg",
        tags: ["Newsletter", "Player Spotlight", "Andrew Leung", "World Championships"],
      },
      {
        id: "newsletter-july-2023",
        title: "July 2023 Newsletter - World Championships Prep",
        excerpt: "Big events are upcoming with doubles world championships in London and singles/team world championships in Rotterdam!",
        content: "Big events are upcoming end of July and Early August with doubles world championships in London and singles/team world championships in Rotterdam! A large contingent of US based players are making the trek.\n\nUS BASED PLAYERS ON THE WORLD TOUR\nUS players have been making quite the splash! Stephanie Chung and Pat Moran earned medals in the Canary Islands and Finland! Mikhail Kazantsev won a medal at the Thailand Open! Katrin Maldre added to her collection at the French Open! Stephanie Chung has been continuing her Euro Tour claiming podium finishes in Denmark, Germany and Switzerland!\n\nWOMEN'S RACKETLON NIGHT\nIn honor of women's month, we hosted a women's only racketlon night at Waterline Square in NYC. 25 talented athletes gave the sport a go! We even added pickleball and spikeball as bonus events!\n\nNYC EVENING BATTLES\nMore new players have emerged through various fun days in the Upper West Side of NYC. This has morphed into competitive round robin evenings. Congrats to recent winners Noel Mathew and Nivrith Sekhar!\n\nPLAYER SPOTLIGHT: ALEX PORUSH\nAlex's journey has been one of discovery and passion. From playing tennis in Virginia to becoming a champion in table tennis, then discovering squash at 25, he joined the US National Racketlon team in 2022 and secured the team's historic gold medal at the world championships in Graz, Austria that summer!",
        date: "2023-07-15",
        author: "USA Racketlon",
        imageUrl: "/assets/IMG_7473_1764198924104.jpeg",
        tags: ["Newsletter", "World Championships", "Player Spotlight", "Alex Porush"],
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

    const samplePartners: Partner[] = [
      {
        id: "partner-1",
        name: "Open Squash",
        description: "Open Squash is an official partner of USA Racketlon. Their mission is to make squash more accessible to the general public! With 5 state of the art courts and an amazing location in the heart of NYC, we highly recommend checking them out next time you want to play squash in the city. Who knows, you may run into some other Racketlon players while you are there!\n\nThey have helped us introduce more racket athletes to squash through amazing training clinics for beginners and enabled us to conduct singles and team leagues for Racketlon in NYC! Thanks, Open Squash for all you do!",
        logoUrl: "https://usaracketlon.com/wp-content/uploads/2022/01/capture.png",
        link: "https://www.opensquash.org/"
      },
      {
        id: "partner-2",
        name: "Michelle Li",
        description: "As the world's #10 professional badminton player, Michelle Li has been a Racketlon ambassador for North America, spreading her appreciation for the sport.",
        link: "https://www.instagram.com/michelleli/?hl=en"
      }
    ];

    sampleEvents.forEach(event => this.events.set(event.id, event));
    sampleNews.forEach(article => this.news.set(article.id, article));
    sampleResults.forEach(result => this.results.set(result.id, result));
    sampleGallery.forEach(image => this.gallery.set(image.id, image));
    samplePartners.forEach(partner => this.partners.set(partner.id, partner));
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

  async getPartners(): Promise<Partner[]> {
    return Array.from(this.partners.values());
  }
}

export const storage = new MemStorage();
