import React, { useState } from 'react';
import { Trophy, Compass, Star, Users, Shield, Target, Flame, Waves, Award } from 'lucide-react';

interface SportsItem {
  id: string;
  name: string;
  image: string;
  description: string;
  coach: string;
  season: string;
}

const sportsList: SportsItem[] = [
  {
    id: 'cricket',
    name: 'Cricket',
    image: 'https://images.unsplash.com/photo-1531415080290-bc9851398904?auto=format&fit=crop&w=800&q=80',
    description: 'Senior Academy Cricket Team. Learn advanced bowling, batting skills, and team tactics.',
    coach: 'Coach Alan Shepherd',
    season: 'Autumn / Summer',
  },
  {
    id: 'football',
    name: 'Football (Soccer)',
    image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80',
    description: 'Vibrant training sessions centering on skill work, coordination, stamina, and standard state tournaments.',
    coach: 'Coach Clara Diaz',
    season: 'Year Round',
  },
  {
    id: 'basketball',
    name: 'Basketball',
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=800&q=80',
    description: 'Drills on shooting formats, dribbling coordinates, spatial positioning, and high-intensity game plays.',
    coach: 'Coach Mark Jordan',
    season: 'Winter / Spring',
  },
  {
    id: 'tennis',
    name: 'Lawn Tennis',
    image: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&w=800&q=80',
    description: 'Singles and doubles coaching focus, footwork dynamics, spin serves, and friendly weekend school matches.',
    coach: 'Coach Roger Vance',
    season: 'Spring / Summer',
  },
  {
    id: 'hockey',
    name: 'Field Hockey',
    image: 'https://images.unsplash.com/photo-1515523110800-9415d13b84a8?auto=format&fit=crop&w=800&q=80',
    description: 'Stamina-backed stick skills, defensive strategies, dribbles, and tactical team cohesion building.',
    coach: 'Coach Sarah Miller',
    season: 'Winter',
  },
  {
    id: 'badminton',
    name: 'Badminton',
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=800&q=80',
    description: 'Master fast reflex rallies, wrist-flick smash techniques, court coverage speed, and tactical singles/doubles positions.',
    coach: 'Coach Pawan Kumar',
    season: 'Year Round',
  },
  {
    id: 'swimming',
    name: 'Swimming',
    image: 'https://images.unsplash.com/photo-1530541930197-ff16ac917b0e?auto=format&fit=crop&w=800&q=80',
    description: 'Learn efficient breathing techniques, breaststroke, freestyle, butterfly styles, and participate in inter-school aquatic meets.',
    coach: 'Coach Elena Rostova',
    season: 'Spring / Summer',
  },
  {
    id: 'table-tennis',
    name: 'Table Tennis',
    image: 'https://images.unsplash.com/photo-1534158914592-062992fbe900?auto=format&fit=crop&w=800&q=80',
    description: 'Build lightning-fast reaction times, backhand spin angles, and highly concentrated defensive block methods on our indoor tables.',
    coach: 'Coach Victor Lin',
    season: 'Winter / Spring',
  },
  {
    id: 'athletics',
    name: 'Athletics & Track',
    image: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=800&q=80',
    description: 'Structured sprinting programs, mid-distance relays, long jump, high jump techniques, and complete fitness conditioning programs.',
    coach: 'Coach Arthur Fleming',
    season: 'Autumn / Spring',
  },
];

const getSportGradient = (id: string) => {
  switch (id) {
    case 'cricket': return 'from-emerald-500 to-teal-700';
    case 'football': return 'from-green-500 to-emerald-600';
    case 'basketball': return 'from-orange-500 to-amber-700';
    case 'tennis': return 'from-lime-500 to-emerald-600';
    case 'hockey': return 'from-cyan-500 to-blue-700';
    case 'badminton': return 'from-sky-500 to-indigo-650';
    case 'swimming': return 'from-blue-500 to-cyan-600';
    case 'table-tennis': return 'from-rose-500 to-red-650';
    case 'athletics': return 'from-purple-500 to-indigo-700';
    default: return 'from-indigo-500 to-purple-650';
  }
};

const getSportIcon = (id: string) => {
  const cn = "w-14 h-14 text-white/90 drop-shadow-md animate-pulse";
  switch (id) {
    case 'cricket': return <Target className={cn} />;
    case 'football': return <Flame className={cn} />;
    case 'basketball': return <Trophy className={cn} />;
    case 'tennis': return <Compass className={cn} />;
    case 'hockey': return <Shield className={cn} />;
    case 'badminton': return <Award className={cn} />;
    case 'swimming': return <Waves className={cn} />;
    case 'table-tennis': return <Target className={cn} />;
    case 'athletics': return <Flame className={cn} />;
    default: return <Trophy className={cn} />;
  }
};

export default function SportsGallery() {
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});
  const [useVectorBadges, setUseVectorBadges] = useState<boolean>(false);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Gallery Header Banner */}
      <div className="bg-gradient-to-br from-indigo-700 to-purple-800 p-8 rounded-3xl text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 bottom-0 -mb-10 -mr-10 w-48 h-48 bg-white/5 rounded-full blur-2xl" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-300" />
              <span className="text-xs font-semibold tracking-wider text-amber-200 uppercase">School Athletics</span>
            </div>
            <h2 id="sports-gallery-heading" className="text-2xl md:text-3xl font-extrabold tracking-tight">
              Sports & Outdoor Activities Gallery
            </h2>
            <p className="text-indigo-100 text-xs md:text-sm leading-relaxed">
              School is more than scoring grades! We encourage our students to join dynamic training clubs to promote mental tenacity and physical well-being.
            </p>
          </div>

          {/* Toggle fallback selector */}
          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/15 flex flex-col gap-2 shrink-0">
            <span className="text-[10px] font-bold text-amber-300 uppercase tracking-widest block">Display Settings</span>
            <div className="flex items-center gap-3">
              <span className={`text-xs font-bold ${!useVectorBadges ? 'text-white' : 'text-indigo-200'}`}>Photos</span>
              <button
                type="button"
                onClick={() => setUseVectorBadges(!useVectorBadges)}
                className={`w-11 h-6 rounded-full p-0.5 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-amber-400/50 ${
                  useVectorBadges ? 'bg-amber-400' : 'bg-white/30'
                }`}
                aria-label="Toggle visual style fallback"
              >
                <div
                  className={`w-5 h-5 rounded-full bg-indigo-900 shadow-md transform transition-transform duration-200 ${
                    useVectorBadges ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
              <span className={`text-xs font-bold ${useVectorBadges ? 'text-white' : 'text-indigo-200'}`}>Graphic Badges</span>
            </div>
            <p className="text-[10px] text-indigo-200 max-w-[200px]">
              If external photo links are blocked on your local network, switch to Graphic Badges!
            </p>
          </div>
        </div>
      </div>

      {/* Grid layout of sports */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {sportsList.map((sport) => {
          const showFallback = useVectorBadges || !!imageErrors[sport.id];
          return (
            <div
              key={sport.id}
              id={`sports-card-${sport.id}`}
              className="flex flex-col bg-white rounded-2xl overflow-hidden border border-neutral-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
            >
              {/* Image section with Zoom/Hover effect / Fallback Graphic */}
              <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100 flex items-center justify-center">
                {!showFallback ? (
                  <img
                    src={sport.image}
                    alt={sport.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={() => setImageErrors((prev) => ({ ...prev, [sport.id]: true }))}
                  />
                ) : (
                  <div className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br ${getSportGradient(sport.id)} relative`}>
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.15)_0%,transparent_100%)]" />
                    {getSportIcon(sport.id)}
                    <span className="text-xs font-black tracking-wider text-white bg-black/20 backdrop-blur-xs px-3 py-1 rounded-full uppercase mt-4 z-10 border border-white/5">
                      {sport.name} Club
                    </span>
                  </div>
                )}
                <div className="absolute top-4 left-4 bg-indigo-900/60 backdrop-blur-md px-3 py-1 rounded-full text-white text-[10px] font-bold border border-white/10 uppercase">
                  {sport.season}
                </div>
              </div>

              {/* Content section */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-lg font-black text-neutral-800 group-hover:text-indigo-600 transition-colors">
                    {sport.name}
                  </h3>
                  <p className="text-neutral-500 text-xs leading-relaxed line-clamp-3">
                    {sport.description}
                  </p>
                </div>

                {/* Coach details metadata */}
                <div className="border-t border-neutral-50 pt-3 flex items-center justify-between text-[11px] text-neutral-400 font-semibold uppercase">
                  <span className="flex items-center gap-1 text-neutral-500">
                    <Users className="w-3.5 h-3.5" /> Coach: {sport.coach}
                  </span>
                  <span className="flex items-center gap-0.5 text-amber-500">
                    <Star className="w-3 h-3 fill-amber-500" /> Club Active
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
