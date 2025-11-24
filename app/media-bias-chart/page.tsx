"use client";

import MediaBiasChart from "@/components/chart";
import { MediaSource } from "@/types/mediasource";

export default function MediaBiasChartPage() {
  return (
    <main className="w-full h-screen p-6 
      bg-neutral-950
      flex flex-col items-center justify-start">

      {/* PAGE TITLE */}
      <h1
        className="text-4xl font-semibold text-white mb-6 
        drop-shadow-[0_4px_6px_rgba(0,0,0,0.25)] tracking-tight"
      >
        Interactive Media Bias Chart
      </h1>

      {/* GLASS CARD */}
      <div
        className="
        w-full h-[85vh] max-w-7xl
        rounded-2xl 
        border border-white/20 
        shadow-2xl 
        backdrop-blur-xl 
        p-2
        bg-blue-900/30
        "
      >
        <div className="w-full h-full rounded-xl overflow-hidden">
          <MediaBiasChart data={data} />
        </div>
      </div>

      {/* FOOTER */}
      <div className="mt-6 text-white/70 text-sm tracking-wide">
        Built with ❤️
      </div>
    </main>
  );
}



 const data: MediaSource[] = [
  { id: "1", name: "The Hindu", bias: -8, reliability: 58, logo: "https://logo.clearbit.com/thehindu.com" },
  { id: "2", name: "The Indian Express", bias: -5, reliability: 56, logo: "https://logo.clearbit.com/indianexpress.com" },
  { id: "3", name: "Hindustan Times", bias: -3, reliability: 54, logo: "https://logo.clearbit.com/hindustantimes.com" },
  { id: "4", name: "The Times of India", bias: 1, reliability: 48, logo: "https://logo.clearbit.com/timesofindia.com" },
  { id: "5", name: "Deccan Herald", bias: -2, reliability: 50, logo: "https://logo.clearbit.com/deccanherald.com" },
  { id: "6", name: "The Economic Times", bias: 4, reliability: 52, logo: "https://logo.clearbit.com/economictimes.com" },
  { id: "7", name: "Live Mint", bias: 3, reliability: 51, logo: "https://logo.clearbit.com/livemint.com" },
  { id: "8", name: "Business Standard", bias: 2, reliability: 55, logo: "https://logo.clearbit.com/business-standard.com" },
  { id: "9", name: "The Statesman", bias: -4, reliability: 45, logo: "https://logo.clearbit.com/statesman.com" },
  { id: "10", name: "The Pioneer", bias: 10, reliability: 40, logo: "https://logo.clearbit.com/dailypioneer.com" },
  { id: "11", name: "The Asian Age", bias: -6, reliability: 42, logo: "https://logo.clearbit.com/asianage.com" },

  // English TV / Digital
  { id: "12", name: "NDTV 24x7", bias: -15, reliability: 48, logo: "https://logo.clearbit.com/ndtv.com" },
  { id: "13", name: "Republic TV", bias: 30, reliability: 28, logo: "https://logo.clearbit.com/republicworld.com" },
  { id: "14", name: "India Today TV", bias: 8, reliability: 40, logo: "https://logo.clearbit.com/indiatoday.in" },
  { id: "15", name: "CNN-News18", bias: 12, reliability: 38, logo: "https://logo.clearbit.com/news18.com" },
  { id: "16", name: "Times Now", bias: 22, reliability: 32, logo: "https://logo.clearbit.com/timesnownews.com" },
  { id: "17", name: "WION", bias: 5, reliability: 45, logo: "https://logo.clearbit.com/wionews.com" },
  { id: "18", name: "The Print", bias: -10, reliability: 42, logo: "https://logo.clearbit.com/theprint.in" },
  { id: "19", name: "The Wire", bias: -18, reliability: 38, logo: "https://logo.clearbit.com/thewire.in" },
  { id: "20", name: "Scroll.in", bias: -16, reliability: 40, logo: "https://logo.clearbit.com/scroll.in" },
  { id: "21", name: "Newslaundry", bias: -12, reliability: 48, logo: "https://logo.clearbit.com/newslaundry.com" },
  { id: "22", name: "OpIndia", bias: 35, reliability: 15, logo: "https://logo.clearbit.com/opindia.com" },

  // Hindi News
  { id: "23", name: "Aaj Tak", bias: 10, reliability: 30, logo: "https://logo.clearbit.com/aajtak.in" },
  { id: "24", name: "Zee News", bias: 18, reliability: 25, logo: "https://logo.clearbit.com/zeenews.india.com" },
  { id: "25", name: "ABP News", bias: 5, reliability: 35, logo: "https://logo.clearbit.com/abplive.com" },
  { id: "26", name: "News18 India", bias: 14, reliability: 33, logo: "https://logo.clearbit.com/news18.com" },
  { id: "27", name: "NDTV India", bias: -14, reliability: 42, logo: "https://logo.clearbit.com/ndtv.com" },
  { id: "28", name: "TV9 Bharatvarsh", bias: 15, reliability: 29, logo: "https://logo.clearbit.com/tv9hindi.com" },
  { id: "29", name: "Dainik Bhaskar", bias: 0, reliability: 38, logo: "https://logo.clearbit.com/bhaskar.com" },
  { id: "30", name: "Jagran", bias: 6, reliability: 32, logo: "https://logo.clearbit.com/jagran.com" },

  // Public Broadcasters
  { id: "31", name: "DD News", bias: 15, reliability: 55, logo: "https://logo.clearbit.com/ddnews.gov.in" },
  { id: "32", name: "All India Radio (AIR)", bias: 12, reliability: 58, logo: "https://logo.clearbit.com/newsonair.gov.in" },

  // Regional / Niche
  { id: "34", name: "The Quint", bias: -10, reliability: 39, logo: "https://logo.clearbit.com/thequint.com" },
  { id: "35", name: "Swarajya Magazine", bias: 20, reliability: 30, logo: "https://logo.clearbit.com/swarajyamag.com" },
  { id: "36", name: "Firstpost", bias: 10, reliability: 36, logo: "https://logo.clearbit.com/firstpost.com" },
  { id: "37", name: "DailyO", bias: 9, reliability: 34, logo: "https://logo.clearbit.com/dailyo.in" },
  { id: "38", name: "Outlook Magazine", bias: -5, reliability: 47, logo: "https://logo.clearbit.com/outlookindia.com" },
  { id: "39", name: "Rediff News", bias: -2, reliability: 37, logo: "https://logo.clearbit.com/rediff.com" },
  { id: "40", name: "ANI", bias: 5, reliability: 50, logo: "https://logo.clearbit.com/aninews.in" },
  { id: "41", name: "PTI", bias: -1, reliability: 60, logo: "https://placehold.co/100x100?text=PTI" },
  { id: "42", name: "Goa Chronicle", bias: 28, reliability: 10, logo: "https://logo.clearbit.com/goachronicle.com" },
  { id: "43", name: "Mid-Day", bias: -1, reliability: 40, logo: "https://logo.clearbit.com/mid-day.com" },
  { id: "44", name: "ETV Bharat", bias: 8, reliability: 35, logo: "https://logo.clearbit.com/etvbharat.com" },
  { id: "45", name: "Mathrubhumi", bias: -3, reliability: 52, logo: "https://logo.clearbit.com/mathrubhumi.com" },
  { id: "46", name: "Ananda Bazar Patrika", bias: -2, reliability: 48, logo: "https://logo.clearbit.com/anandabazar.com" },
  { id: "47", name: "India TV", bias: 16, reliability: 28, logo: "https://logo.clearbit.com/indiatvnews.com" },
  { id: "48", name: "NewsX", bias: 12, reliability: 31, logo: "https://logo.clearbit.com/newsx.com" },
  { id: "49", name: "Republic Bharat", bias: 32, reliability: 22, logo: "https://logo.clearbit.com/republicworld.com" },
  { id: "50", name: "Organiser Magazine", bias: 38, reliability: 18, logo: "https://logo.clearbit.com/organiser.org" },

  // Digital Only
  { id: "51", name: "NewsClick", bias: -20, reliability: 28, logo: "https://logo.clearbit.com/newsclick.in" },
  { id: "52", name: "Mojo Story", bias: -6, reliability: 42, logo: "https://logo.clearbit.com/mojostory.com" },
  { id: "53", name: "The Better India", bias: -2, reliability: 50, logo: "https://logo.clearbit.com/thebetterindia.com" },
  { id: "54", name: "South First", bias: -8, reliability: 45, logo: "https://logo.clearbit.com/thesouthfirst.com" },
  { id: "55", name: "Boom Live", bias: -4, reliability: 56, logo: "https://logo.clearbit.com/boomlive.in" },
  { id: "56", name: "Alt News", bias: -12, reliability: 60, logo: "https://logo.clearbit.com/altnews.in" },
  { id: "57", name: "Factly", bias: -5, reliability: 58, logo: "https://logo.clearbit.com/factly.in" },
  { id: "58", name: "The Probe", bias: -10, reliability: 40, logo: "https://logo.clearbit.com/theprobe.in" },
  { id: "59", name: "MoneyControl", bias: 4, reliability: 52, logo: "https://logo.clearbit.com/moneycontrol.com" },
  { id: "60", name: "The Ken", bias: 2, reliability: 57, logo: "https://logo.clearbit.com/the-ken.com" },

  // YouTube / Influencer Media
  { id: "62", name: "AKTK Bharat", bias: 30, reliability: 22, logo: "https://placehold.co/100x100?text=AKTK" },
  { id: "63", name: "Curly Tales", bias: 0, reliability: 50, logo: "https://logo.clearbit.com/curlytales.com" },
  { id: "64", name: "BeerBiceps Media", bias: 3, reliability: 48, logo: "https://logo.clearbit.com/beerbiceps.com" },
  { id: "65", name: "ScoopWhoop", bias: -6, reliability: 45, logo: "https://logo.clearbit.com/scoopwhoop.com" },

  // Regional Newspapers
  { id: "66", name: "Malayala Manorama", bias: -4, reliability: 52, logo: "https://logo.clearbit.com/manoramaonline.com" },
  { id: "67", name: "Eenadu", bias: 12, reliability: 40, logo: "https://logo.clearbit.com/eenadu.net" },
  { id: "68", name: "Sakshi", bias: -10, reliability: 35, logo: "https://logo.clearbit.com/sakshi.com" },
  { id: "69", name: "Lokmat", bias: 6, reliability: 45, logo: "https://logo.clearbit.com/lokmat.com" },
  { id: "70", name: "Sandesh", bias: 8, reliability: 38, logo: "https://logo.clearbit.com/sandesh.com" },
  { id: "71", name: "Dina Thanthi", bias: 2, reliability: 42, logo: "https://logo.clearbit.com/dailythanthi.com" },
  { id: "72", name: "Dinamalar", bias: 8, reliability: 40, logo: "https://logo.clearbit.com/dinamalar.com" },
  { id: "73", name: "Rajasthan Patrika", bias: 1, reliability: 47, logo: "https://logo.clearbit.com/patrika.com" },
  { id: "74", name: "Udayavani", bias: -2, reliability: 44, logo: "https://logo.clearbit.com/udayavani.com" },
  { id: "75", name: "Kannada Prabha", bias: 4, reliability: 40, logo: "https://logo.clearbit.com/kannadaprabha.com" },

  // Regional TV
  { id: "76", name: "Asianet News", bias: -6, reliability: 48, logo: "https://logo.clearbit.com/asianetnews.com" },
  { id: "77", name: "Sun News", bias: -8, reliability: 42, logo: "https://logo.clearbit.com/sunnews.com" },
  { id: "78", name: "Polimer News", bias: 10, reliability: 36, logo: "https://logo.clearbit.com/polimernews.com" },
  { id: "79", name: "TV5 News (Telugu)", bias: -12, reliability: 32, logo: "https://logo.clearbit.com/tv5news.in" },
  { id: "80", name: "Public TV", bias: 7, reliability: 35, logo: "https://logo.clearbit.com/publictv.in" },
  { id: "81", name: "News7 Tamil", bias: 5, reliability: 34, logo: "https://logo.clearbit.com/news7tamil.live" },
  { id: "82", name: "Kalinga TV", bias: -4, reliability: 38, logo: "https://logo.clearbit.com/kalingatv.com" },
  { id: "83", name: "Prag News", bias: 6, reliability: 32, logo: "https://logo.clearbit.com/pragnews.com" },
  { id: "84", name: "NorthEast Live", bias: 3, reliability: 40, logo: "https://logo.clearbit.com/northeastlivetv.com" },
  { id: "85", name: "ABN Andhra Jyothi", bias: 20, reliability: 30, logo: "https://logo.clearbit.com/andhrajyothy.com" },

  // Vernacular Digital
  { id: "86", name: "Bangla Hunt", bias: 25, reliability: 20, logo: "https://logo.clearbit.com/banglahunt.com" },
  { id: "87", name: "Punjab Kesari", bias: 5, reliability: 39, logo: "https://logo.clearbit.com/punjabkesari.in" },
  { id: "88", name: "News9 Plus", bias: 6, reliability: 48, logo: "https://logo.clearbit.com/news9live.com" },
  { id: "90", name: "The Federal", bias: -8, reliability: 46, logo: "https://logo.clearbit.com/thefederal.com" },

  // Magazines
  { id: "91", name: "Tehelka", bias: -12, reliability: 32, logo: "https://logo.clearbit.com/tehelka.com" },
  { id: "92", name: "Frontline Magazine", bias: -18, reliability: 48, logo: "https://logo.clearbit.com/frontline.thehindu.com" },
  { id: "93", name: "Open Magazine", bias: 12, reliability: 40, logo: "https://logo.clearbit.com/openthemagazine.com" },
  { id: "94", name: "India Forum", bias: -5, reliability: 55, logo: "https://logo.clearbit.com/indiaforums.com" },
  { id: "95", name: "Caravan Magazine", bias: -20, reliability: 35, logo: "https://logo.clearbit.com/caravanmagazine.in" },

  // Business & Finance
  { id: "96", name: "Business Today", bias: 4, reliability: 50, logo: "https://logo.clearbit.com/businesstoday.in" },
  { id: "97", name: "Bloomberg Quint", bias: 2, reliability: 55, logo: "https://logo.clearbit.com/bqprime.com" },
  { id: "98", name: "Crisil Research Media", bias: 0, reliability: 60, logo: "https://logo.clearbit.com/crisil.com" },
  { id: "99", name: "Zee Business", bias: 15, reliability: 32, logo: "https://logo.clearbit.com/zeebiz.com" },
  { id: "100", name: "CNBC TV18", bias: 6, reliability: 52, logo: "https://logo.clearbit.com/cnbctv18.com" },

  // Misc / Tech / Youth
  { id: "101", name: "Gadgets 360", bias: -6, reliability: 50, logo: "https://logo.clearbit.com/gadgets360.com" },
  { id: "102", name: "InShorts", bias: 0, reliability: 44, logo: "https://logo.clearbit.com/inshorts.com" },
  { id: "103", name: "The Logical Indian", bias: -10, reliability: 46, logo: "https://logo.clearbit.com/thelogicalindian.com" },
  { id: "104", name: "Youth Ki Awaaz", bias: -15, reliability: 38, logo: "https://logo.clearbit.com/youthkiawaaz.com" },
  { id: "105", name: "Wionews.com Digital", bias: 5, reliability: 46, logo: "https://logo.clearbit.com/wionews.com" }
];

