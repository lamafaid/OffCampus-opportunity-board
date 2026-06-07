'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import {
  Grid, Card, CardContent, TextField, Select, MenuItem,
  Typography, Chip, Box, InputLabel, FormControl,
  IconButton, Modal, Drawer, Switch, FormControlLabel,
  Skeleton, Tooltip, Fade, Divider, InputAdornment,
  Tabs, Tab, Avatar, Alert, Button,
  useMediaQuery
} from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import SearchIcon from '@mui/icons-material/Search';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import CloseIcon from '@mui/icons-material/Close';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import BusinessIcon from '@mui/icons-material/Business';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import FilterListIcon from '@mui/icons-material/FilterList';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import WorkIcon from '@mui/icons-material/Work';
import SchoolIcon from '@mui/icons-material/School';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import SortIcon from '@mui/icons-material/Sort';
import TuneIcon from '@mui/icons-material/Tune';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import StarIcon from '@mui/icons-material/Star';
import ShareIcon from '@mui/icons-material/Share';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import AccessTimeFilledIcon from '@mui/icons-material/AccessTimeFilled';
import ClearIcon from '@mui/icons-material/Clear';
import ViewListIcon from '@mui/icons-material/ViewList';
import GridViewIcon from '@mui/icons-material/GridView';

// ─── Data ─────────────────────────────────────────────────────────────────────

interface Opportunity {
  id: number;
  title: string;
  company: string;
  category: 'Internship' | 'Student Club' | 'Part-time';
  location: string;
  isPaid: boolean;
  description: string;
  isNew?: boolean;
  postedDaysAgo: number;
}

const MOCK_DATA: Opportunity[] = [
  { id: 1, title: "Frontend Engineering Intern", company: "Offcampus", category: "Internship", location: "Remote", isPaid: true, isNew: true, postedDaysAgo: 1, description: "Learn Next.js and build real startup features. Work alongside experienced engineers on production code that real users depend on every day." },
  { id: 2, title: "Marketing & Growth Assistant", company: "Spark Media", category: "Part-time", location: "Hybrid", isPaid: true, isNew: false, postedDaysAgo: 5, description: "Help manage social campaigns and student outreach. Own real campaigns and measure their impact across multiple digital channels." },
  { id: 3, title: "Robotics & AI Club Member", company: "Campus Tech Society", category: "Student Club", location: "On-Campus", isPaid: false, isNew: true, postedDaysAgo: 2, description: "Build autonomous rovers and prepare for the national spring competition. Collaborate with a passionate team of engineers and designers." },
  { id: 4, title: "UI/UX Design Intern", company: "Creative Labs", category: "Internship", location: "Remote", isPaid: false, isNew: false, postedDaysAgo: 10, description: "Prototype next-generation mobile wireframes for students. Your designs will directly shape the product roadmap and user experience." },
  { id: 5, title: "University Consulting Group", company: "Apex Consulting Club", category: "Student Club", location: "On-Campus", isPaid: false, isNew: false, postedDaysAgo: 14, description: "Solve real-world business cases for local non-profits and startups. Develop the analytical and communication skills that top firms look for." },
  { id: 6, title: "Campus Brand Ambassador", company: "RedBull", category: "Part-time", location: "On-Campus", isPaid: true, isNew: true, postedDaysAgo: 3, description: "Represent the brand, organize events, and sample products on campus. Build your event management and marketing skills in a dynamic environment." }
];

const formatPostedDate = (daysAgo: number): string => {
  if (daysAgo === 0) return 'Today';
  if (daysAgo === 1) return 'Yesterday';
  if (daysAgo < 7) return `${daysAgo} days ago`;
  if (daysAgo < 14) return '1 week ago';
  return `${Math.floor(daysAgo / 7)} weeks ago`;
};

const CATEGORY_CONFIG = {
  Internship:     { color: '#4f46e5', lightColor: '#eef2ff', darkBg: '#4f46e520', icon: <WorkIcon fontSize="small" /> },
  'Student Club': { color: '#059669', lightColor: '#ecfdf5', darkBg: '#05966920', icon: <SchoolIcon fontSize="small" /> },
  'Part-time':    { color: '#d97706', lightColor: '#fffbeb', darkBg: '#d9770620', icon: <AccessTimeIcon fontSize="small" /> },
};

const COMPANY_COLORS: Record<string, string> = {
  Offcampus: '#4f46e5', 'Spark Media': '#db2777', 'Campus Tech Society': '#059669',
  'Creative Labs': '#d97706', 'Apex Consulting Club': '#2563eb', RedBull: '#dc2626',
};

const COMPANY_INITIALS = (name: string) =>
  name.split(' ').map((w: string) => w[0]).join('').slice(0, 2).toUpperCase();

// ─── Animated Counter ──────────────────────────────────────────────────────────

function AnimatedCounter({ target, color }: { target: number; color: string }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let current = 0;
    const step = Math.ceil(Math.max(target, 1) / 20);
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { setCount(target); clearInterval(timer); }
      else setCount(current);
    }, 40);
    return () => clearInterval(timer);
  }, [target]);
  return <Typography variant="h4" sx={{ fontWeight: 900, color, lineHeight: 1, letterSpacing: '-1px' }}>{count}</Typography>;
}

// ─── Skeleton Card ─────────────────────────────────────────────────────────────

function SkeletonCard({ darkMode }: { darkMode: boolean }) {
  return (
    <Card sx={{ height: 240, borderRadius: 3, p: 1, bgcolor: darkMode ? '#1e1e2e' : '#fff', border: `1px solid ${darkMode ? '#ffffff10' : '#e2e8f0'}`, boxShadow: 'none' }}>
      <CardContent>
        <Skeleton variant="rounded" width={80} height={24} sx={{ mb: 2 }} />
        <Box sx={{ display: 'flex', gap: 1.5, mb: 1.5 }}>
          <Skeleton variant="circular" width={42} height={42} />
          <Box sx={{ flex: 1 }}>
            <Skeleton variant="text" sx={{ fontSize: '1rem' }} />
            <Skeleton variant="text" width="50%" sx={{ fontSize: '0.75rem' }} />
          </Box>
        </Box>
        <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
          <Skeleton variant="rounded" width={90} height={24} />
          <Skeleton variant="rounded" width={70} height={24} />
        </Box>
        <Skeleton variant="rounded" width="100%" height={36} />
      </CardContent>
    </Card>
  );
}

// ─── Search Bar ────────────────────────────────────────────────────────────────

function SearchBar({ search, setSearch, searchRef, filteredCount, isMobile, darkMode, compact = false }: {
  search: string; setSearch: (v: string) => void;
  searchRef: React.RefObject<HTMLInputElement | null>;
  filteredCount: number; totalCount: number;
  isMobile: boolean; darkMode: boolean; compact?: boolean;
}) {
  return (
    <Box sx={{
      display: 'flex', gap: 1,
      bgcolor: darkMode ? '#1a1a2e' : '#fff',
      border: `1.5px solid ${darkMode ? '#ffffff12' : '#e2e8f0'}`,
      borderRadius: compact ? 2.5 : 3,
      p: compact ? '4px' : '6px',
      boxShadow: darkMode ? 'none' : '0 4px 24px rgba(79,70,229,0.08)',
      maxWidth: compact ? '100%' : 500,
      width: '100%',
      '&:focus-within': { borderColor: '#4f46e5', boxShadow: '0 0 0 4px rgba(79,70,229,0.08)' },
      transition: 'all 0.2s',
    }}>
      <TextField
        inputRef={searchRef}
        placeholder={isMobile ? 'Search...' : 'Search by title or company...  ( / )'}
        variant="standard"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            searchRef.current?.blur();
            window.scrollTo({ top: 600, behavior: 'smooth' });
          }
        }}
        slotProps={{
          input: {
            disableUnderline: true,
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: '#94a3b8', fontSize: 20, ml: 0.5 }} />
              </InputAdornment>
            ),
            endAdornment: search.length > 0 ? (
              <InputAdornment position="end">
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <Box sx={{ px: 1, py: 0.2, borderRadius: 1.5, bgcolor: filteredCount > 0 ? '#4f46e510' : '#dc262610', border: `1px solid ${filteredCount > 0 ? '#4f46e525' : '#dc262625'}` }}>
                    <Typography sx={{ fontSize: '0.68rem', fontWeight: 800, color: filteredCount > 0 ? '#4f46e5' : '#dc2626', lineHeight: 1.4 }}>{filteredCount}</Typography>
                  </Box>
                  <IconButton size="small" onClick={() => { setSearch(''); searchRef.current?.focus(); }}
                    sx={{ p: 0.3, color: darkMode ? '#475569' : '#94a3b8', '&:hover': { color: '#dc2626', bgcolor: '#dc262610' }, transition: 'all 0.15s' }}>
                    <ClearIcon sx={{ fontSize: 16 }} />
                  </IconButton>
                </Box>
              </InputAdornment>
            ) : null,
          }
        }}
        sx={{ flex: 1, px: 1 }}
      />
      {!compact && (
        <Button variant="contained" onClick={() => { searchRef.current?.blur(); window.scrollTo({ top: 600, behavior: 'smooth' }); }}
          sx={{ bgcolor: '#4f46e5', color: '#fff', fontWeight: 700, borderRadius: 2, px: { xs: 2.5, md: 3.5 }, textTransform: 'none', fontSize: '0.9rem', whiteSpace: 'nowrap', '&:hover': { bgcolor: '#4338ca' }, boxShadow: 'none' }}>
          {isMobile ? <ArrowForwardIcon /> : 'Search'}
        </Button>
      )}
    </Box>
  );
}

// ─── Sticky Search Bar ─────────────────────────────────────────────────────────

function StickySearchBar({ search, setSearch, searchRef, filteredCount, totalCount, isMobile, darkMode, visible }: {
  search: string; setSearch: (v: string) => void;
  searchRef: React.RefObject<HTMLInputElement | null>;
  filteredCount: number; totalCount: number;
  isMobile: boolean; darkMode: boolean; visible: boolean;
}) {
  return (
    <Fade in={visible}>
      <Box sx={{
        position: 'fixed', top: 56, left: 0, right: 0, zIndex: 99,
        bgcolor: darkMode ? 'rgba(13,13,26,0.97)' : 'rgba(255,255,255,0.97)',
        backdropFilter: 'blur(20px)',
        borderBottom: `1px solid ${darkMode ? '#ffffff0e' : '#f1f5f9'}`,
        px: { xs: 2, md: 4 }, py: 1.2,
        boxShadow: darkMode ? '0 4px 24px rgba(0,0,0,0.3)' : '0 4px 24px rgba(79,70,229,0.06)',
      }}>
        <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
          <SearchBar search={search} setSearch={setSearch} searchRef={searchRef}
            filteredCount={filteredCount} totalCount={totalCount}
            isMobile={isMobile} darkMode={darkMode} compact />
        </Box>
      </Box>
    </Fade>
  );
}

// ─── Detail Modal ──────────────────────────────────────────────────────────────

function DetailModal({ item, open, onClose, bookmarked, onToggleBookmark, darkMode, onShare }: {
  item: Opportunity | null; open: boolean; onClose: () => void;
  bookmarked: boolean; onToggleBookmark: () => void; darkMode: boolean; onShare: () => void;
}) {
  if (!item) return null;
  const cfg = CATEGORY_CONFIG[item.category];
  const companyColor = COMPANY_COLORS[item.company] || '#4f46e5';
  return (
    <Modal open={open} onClose={onClose} closeAfterTransition>
      <Fade in={open}>
        <Box sx={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: { xs: '92%', sm: 560 }, bgcolor: darkMode ? '#13131f' : '#fff', borderRadius: 4, boxShadow: darkMode ? '0 32px 80px rgba(0,0,0,0.6)' : '0 32px 80px rgba(0,0,0,0.12)', outline: 'none', overflow: 'hidden', border: `1px solid ${darkMode ? '#ffffff0e' : '#e2e8f0'}` }}>
          <Box sx={{ p: 3, display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', borderBottom: `1px solid ${darkMode ? '#ffffff0e' : '#f1f5f9'}`, background: darkMode ? `linear-gradient(135deg, ${companyColor}18, transparent)` : `linear-gradient(135deg, ${cfg.lightColor}, #fff)` }}>
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
              <Avatar sx={{ bgcolor: companyColor, width: 52, height: 52, fontSize: '1rem', fontWeight: 900, boxShadow: `0 4px 16px ${companyColor}40`, border: `3px solid ${darkMode ? '#13131f' : '#fff'}` }}>
                {COMPANY_INITIALS(item.company)}
              </Avatar>
              <Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.3 }}>
                  <Typography variant="h6" sx={{ fontWeight: 800, color: darkMode ? '#f8fafc' : '#0f172a', lineHeight: 1.2 }}>{item.title}</Typography>
                  {item.isNew && <Box sx={{ px: 0.8, py: 0.2, borderRadius: 1, bgcolor: '#4f46e5', fontSize: '0.6rem', fontWeight: 900, color: '#fff', letterSpacing: 1 }}>NEW</Box>}
                </Box>
                <Typography variant="body2" sx={{ color: darkMode ? '#64748b' : '#94a3b8', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <BusinessIcon sx={{ fontSize: 13 }} /> {item.company}
                </Typography>
              </Box>
            </Box>
            <Box sx={{ display: 'flex', gap: 0.5 }}>
              <Tooltip title="Copy link"><IconButton onClick={onShare} size="small" sx={{ '&:hover': { bgcolor: '#4f46e515' } }}><ShareIcon sx={{ color: darkMode ? '#64748b' : '#94a3b8', fontSize: 18 }} /></IconButton></Tooltip>
              <Tooltip title={bookmarked ? 'Remove' : 'Save'}><IconButton onClick={onToggleBookmark} size="small" sx={{ '&:hover': { bgcolor: cfg.color + '15' } }}>{bookmarked ? <BookmarkIcon sx={{ color: cfg.color }} /> : <BookmarkBorderIcon sx={{ color: darkMode ? '#64748b' : '#94a3b8' }} />}</IconButton></Tooltip>
              <IconButton onClick={onClose} size="small"><CloseIcon sx={{ color: darkMode ? '#64748b' : '#94a3b8' }} /></IconButton>
            </Box>
          </Box>
          <Box sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2.5 }}>
              <Chip icon={cfg.icon} label={item.category} size="small" sx={{ bgcolor: darkMode ? cfg.darkBg : cfg.lightColor, color: cfg.color, fontWeight: 700, border: `1px solid ${cfg.color}30` }} />
              <Chip icon={<LocationOnIcon />} label={item.location} size="small" variant="outlined" sx={{ borderColor: darkMode ? '#334155' : '#e2e8f0', color: darkMode ? '#94a3b8' : '#64748b' }} />
              <Chip icon={<AttachMoneyIcon />} label={item.isPaid ? 'Paid' : 'Unpaid'} size="small" sx={{ bgcolor: item.isPaid ? (darkMode ? '#05966920' : '#ecfdf5') : 'transparent', color: item.isPaid ? '#059669' : (darkMode ? '#64748b' : '#94a3b8'), border: `1px solid ${item.isPaid ? '#05966930' : (darkMode ? '#334155' : '#e2e8f0')}` }} />
              <Chip icon={<AccessTimeFilledIcon sx={{ fontSize: '14px !important' }} />} label={formatPostedDate(item.postedDaysAgo)} size="small" variant="outlined" sx={{ borderColor: darkMode ? '#334155' : '#e2e8f0', color: darkMode ? '#64748b' : '#94a3b8', fontSize: '0.7rem' }} />
            </Box>
            <Divider sx={{ mb: 2.5, borderColor: darkMode ? '#ffffff0e' : '#f1f5f9' }} />
            <Typography variant="overline" sx={{ fontWeight: 700, color: darkMode ? '#475569' : '#94a3b8', letterSpacing: 2, fontSize: '0.65rem', mb: 1.5, display: 'block' }}>About This Opportunity</Typography>
            <Typography variant="body1" sx={{ color: darkMode ? '#cbd5e1' : '#334155', lineHeight: 1.8, mb: 3 }}>{item.description}</Typography>
            <Button variant="contained" fullWidth endIcon={<ArrowForwardIcon />} onClick={() => alert('Applications coming soon!')}
              sx={{ bgcolor: cfg.color, '&:hover': { bgcolor: cfg.color, filter: 'brightness(0.9)' }, borderRadius: 2, textTransform: 'none', fontWeight: 700, fontSize: '0.95rem', boxShadow: 'none', py: 1.3 }}>
              Apply Now
            </Button>
          </Box>
        </Box>
      </Fade>
    </Modal>
  );
}

// ─── Hero Preview Card ─────────────────────────────────────────────────────────

function HeroPreviewCard({ darkMode, onCardClick }: { darkMode: boolean; onCardClick: (item: Opportunity) => void }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [fading, setFading] = useState(false);

  const goTo = (index: number) => {
    setFading(true);
    setTimeout(() => {
      setActiveIndex((index + MOCK_DATA.length) % MOCK_DATA.length);
      setFading(false);
    }, 300);
  };

  useEffect(() => {
    const timer = setInterval(() => goTo(activeIndex + 1), 3000);
    return () => clearInterval(timer);
  }, [activeIndex]);

  const featured = MOCK_DATA[activeIndex];
  const cfg = CATEGORY_CONFIG[featured.category];
  const companyColor = COMPANY_COLORS[featured.company] || '#4f46e5';

  return (
    <Box sx={{ position: 'relative' }}>
      <Box sx={{ position: 'absolute', inset: -1, borderRadius: 4, background: 'linear-gradient(135deg, #4f46e540, #7c3aed20)', zIndex: 0 }} />
      <Box
        onClick={() => onCardClick(featured)}
        sx={{
          position: 'relative', zIndex: 1, bgcolor: darkMode ? '#1a1a2e' : '#fff',
          borderRadius: 4, border: `1px solid ${darkMode ? '#ffffff10' : '#e8edf5'}`,
          p: 3, cursor: 'pointer',
          boxShadow: darkMode ? '0 24px 64px rgba(0,0,0,0.4)' : '0 24px 64px rgba(79,70,229,0.12)',
          opacity: fading ? 0 : 1,
          transform: fading ? 'translateY(6px)' : 'translateY(0)',
          transition: 'opacity 0.3s ease, transform 0.3s ease',
          '&:hover': { transform: fading ? 'translateY(6px)' : 'translateY(-2px)' },
        }}>

        {/* Top row */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Chip icon={cfg.icon} label={featured.category} size="small"
            sx={{ bgcolor: darkMode ? cfg.darkBg : cfg.lightColor, color: cfg.color, fontWeight: 700, border: `1px solid ${cfg.color}30`, fontSize: '0.7rem' }} />
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <StarIcon sx={{ fontSize: 13, color: '#f59e0b' }} />
            <Typography variant="caption" sx={{ fontWeight: 700, color: darkMode ? '#64748b' : '#94a3b8' }}>Featured</Typography>
          </Box>
        </Box>

        {/* Company + Title */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
          <Avatar sx={{ bgcolor: companyColor, width: 40, height: 40, fontSize: '0.75rem', fontWeight: 900 }}>
            {COMPANY_INITIALS(featured.company)}
          </Avatar>
          <Box>
            <Typography sx={{ fontWeight: 800, fontSize: '0.9rem', color: darkMode ? '#f1f5f9' : '#0f172a', lineHeight: 1.2 }}>
              {featured.title}
            </Typography>
            <Typography variant="caption" sx={{ color: darkMode ? '#475569' : '#94a3b8', fontWeight: 500 }}>
              {featured.company}
            </Typography>
          </Box>
        </Box>

        {/* Tags */}
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }}>
          <Chip icon={<LocationOnIcon />} label={featured.location} size="small" variant="outlined"
            sx={{ fontSize: '0.68rem', color: darkMode ? '#475569' : '#94a3b8', borderColor: darkMode ? '#1e293b' : '#e8edf5' }} />
          <Chip
            label={featured.isPaid ? '💰 Paid' : 'Unpaid'} size="small"
            sx={{
              fontSize: '0.68rem',
              bgcolor: featured.isPaid ? (darkMode ? '#05966918' : '#f0fdf4') : 'transparent',
              color: featured.isPaid ? '#059669' : (darkMode ? '#475569' : '#94a3b8'),
              border: `1px solid ${featured.isPaid ? '#05966930' : (darkMode ? '#1e293b' : '#e8edf5')}`,
              fontWeight: 600,
            }} />
        </Box>

        {/* Footer row */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', pt: 2, borderTop: `1px solid ${darkMode ? '#ffffff08' : '#f1f5f9'}` }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: darkMode ? '#334155' : '#94a3b8' }}>
            <AccessTimeFilledIcon sx={{ fontSize: 12 }} />
            <Typography variant="caption" sx={{ fontWeight: 600, fontSize: '0.7rem' }}>
              {formatPostedDate(featured.postedDaysAgo)}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: cfg.color }}>
            <Typography variant="caption" sx={{ fontWeight: 800, fontSize: '0.75rem' }}>View role</Typography>
            <ArrowRightAltIcon sx={{ fontSize: 15 }} />
          </Box>
        </Box>

        {/* Prev / Next + Dots */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1.5, mt: 2 }}
          onClick={(e) => e.stopPropagation()}>
          <IconButton size="small" onClick={() => goTo(activeIndex - 1)}
            sx={{ width: 26, height: 26, bgcolor: darkMode ? '#ffffff10' : '#f1f5f9', color: darkMode ? '#64748b' : '#94a3b8', '&:hover': { bgcolor: cfg.color, color: '#fff' }, transition: 'all 0.2s' }}>
            <ArrowForwardIcon sx={{ fontSize: 13, transform: 'rotate(180deg)' }} />
          </IconButton>

          <Box sx={{ display: 'flex', gap: 0.8 }}>
            {MOCK_DATA.map((_, i) => (
              <Box key={i} onClick={() => goTo(i)}
                sx={{
                  width: i === activeIndex ? 16 : 6, height: 6, borderRadius: 3,
                  bgcolor: i === activeIndex ? cfg.color : (darkMode ? '#334155' : '#e2e8f0'),
                  transition: 'all 0.3s ease', cursor: 'pointer',
                }} />
            ))}
          </Box>

          <IconButton size="small" onClick={() => goTo(activeIndex + 1)}
            sx={{ width: 26, height: 26, bgcolor: darkMode ? '#ffffff10' : '#f1f5f9', color: darkMode ? '#64748b' : '#94a3b8', '&:hover': { bgcolor: cfg.color, color: '#fff' }, transition: 'all 0.2s' }}>
            <ArrowForwardIcon sx={{ fontSize: 13 }} />
          </IconButton>
        </Box>
      </Box>

      {/* Floating badge */}
      <Box sx={{ position: 'absolute', bottom: -18, right: -18, zIndex: 2, bgcolor: darkMode ? '#13131f' : '#fff', border: `1px solid ${darkMode ? '#ffffff10' : '#e8edf5'}`, borderRadius: 3, p: 1.5, boxShadow: darkMode ? '0 8px 32px rgba(0,0,0,0.4)' : '0 8px 32px rgba(0,0,0,0.08)', display: 'flex', alignItems: 'center', gap: 1.5, minWidth: 190 }}>
        <Box sx={{ position: 'relative', width: 32, height: 32, flexShrink: 0 }}>
          <Box sx={{ position: 'absolute', inset: 0, borderRadius: '50%', bgcolor: '#05966930', animation: 'pulse-ring 2s ease-out infinite' }} />
          <Box sx={{ position: 'relative', zIndex: 1, width: 32, height: 32, borderRadius: '50%', bgcolor: '#05966918', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <TrendingUpIcon sx={{ fontSize: 16, color: '#059669' }} />
          </Box>
        </Box>
        <Box>
          <Typography sx={{ fontSize: '0.75rem', fontWeight: 800, color: darkMode ? '#f1f5f9' : '#0f172a', lineHeight: 1 }}>6 new this week</Typography>
          <Typography variant="caption" sx={{ color: darkMode ? '#334155' : '#94a3b8', fontSize: '0.68rem' }}>opportunities added</Typography>
        </Box>
      </Box>
    </Box>
  );
}

// ─── Company Logos Row ─────────────────────────────────────────────────────────

function CompanyLogosRow({ darkMode }: { darkMode: boolean }) {
  return (
    <Box sx={{ mt: 3.5 }}>
      <Typography variant="caption" sx={{ color: darkMode ? '#334155' : '#cbd5e1', fontWeight: 700, letterSpacing: 1.5, fontSize: '0.65rem', textTransform: 'uppercase', display: 'block', mb: 1.5 }}>Opportunities from</Typography>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap' }}>
        {Object.entries(COMPANY_COLORS).map(([name, color]) => (
          <Tooltip title={name} key={name}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8, px: 1.4, py: 0.7, borderRadius: 2, border: `1px solid ${darkMode ? '#ffffff0d' : '#e8edf5'}`, bgcolor: darkMode ? '#1a1a2e' : '#fff', cursor: 'default', transition: 'all 0.2s', '&:hover': { borderColor: color + '50', bgcolor: color + '0a', transform: 'translateY(-1px)' } }}>
              <Box sx={{ width: 18, height: 18, borderRadius: '50%', bgcolor: color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Typography sx={{ fontSize: '0.45rem', fontWeight: 900, color: '#fff', lineHeight: 1 }}>{COMPANY_INITIALS(name)}</Typography>
              </Box>
              <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: darkMode ? '#475569' : '#64748b', whiteSpace: 'nowrap' }}>{name}</Typography>
            </Box>
          </Tooltip>
        ))}
      </Box>
    </Box>
  );
}

// ─── Category Section Divider ──────────────────────────────────────────────────

function CategoryDivider({ category, count, darkMode }: { category: string; count: number; darkMode: boolean }) {
  const cfg = CATEGORY_CONFIG[category as keyof typeof CATEGORY_CONFIG];
  if (!cfg) return null;
  return (
    <Grid size={{ xs: 12 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1, mt: 1 }}>
        <Box sx={{
          display: 'flex', alignItems: 'center', gap: 1,
          px: 2, py: 0.8, borderRadius: 2,
          bgcolor: darkMode ? cfg.darkBg : cfg.lightColor,
          border: `1px solid ${cfg.color}30`,
        }}>
          <Box sx={{ color: cfg.color, display: 'flex', alignItems: 'center' }}>{cfg.icon}</Box>
          <Typography sx={{ fontWeight: 800, fontSize: '0.85rem', color: cfg.color }}>{category}</Typography>
          <Box sx={{ px: 0.8, py: 0.1, borderRadius: 1, bgcolor: cfg.color, minWidth: 20, textAlign: 'center' }}>
            <Typography sx={{ fontSize: '0.65rem', fontWeight: 900, color: '#fff', lineHeight: 1.6 }}>{count}</Typography>
          </Box>
        </Box>
        <Box sx={{ flex: 1, height: '1px', background: `linear-gradient(90deg, ${cfg.color}40, transparent)` }} />
      </Box>
    </Grid>
  );
}

// ─── Opportunity Card ──────────────────────────────────────────────────────────

function OpportunityCard({ item, bookmarked, onToggleBookmark, onClick, darkMode, index, listView }: {
  item: Opportunity; bookmarked: boolean; onToggleBookmark: (e: React.MouseEvent) => void;
  onClick: () => void; darkMode: boolean; index: number; listView: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const [swipeX, setSwipeX] = useState(0);
  const [swiping, setSwiping] = useState(false);
  const [swipeTriggered, setSwipeTriggered] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const SWIPE_THRESHOLD = 72;

  const cfg = CATEGORY_CONFIG[item.category];
  const companyColor = COMPANY_COLORS[item.company] || '#4f46e5';

  const handleTouchStart = (e: React.TouchEvent) => { touchStartX.current = e.touches[0].clientX; setSwiping(true); setSwipeTriggered(false); };
  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.touches[0].clientX - touchStartX.current;
    const clamped = Math.max(-SWIPE_THRESHOLD - 16, Math.min(0, dx));
    setSwipeX(clamped);
    if (Math.abs(clamped) >= SWIPE_THRESHOLD) setSwipeTriggered(true); else setSwipeTriggered(false);
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (swipeTriggered) onToggleBookmark(e as unknown as React.MouseEvent);
    setSwipeX(0); setSwiping(false); setSwipeTriggered(false); touchStartX.current = null;
  };

  if (listView) {
    return (
      <Box sx={{ position: 'relative', borderRadius: 2.5, overflow: 'hidden' }}>
        <Box sx={{ position: 'absolute', inset: 0, borderRadius: 2.5, bgcolor: bookmarked ? '#dc262610' : '#4f46e510', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', pr: 2, opacity: swiping ? 1 : 0, transition: 'opacity 0.2s' }}>
          <BookmarkIcon sx={{ color: bookmarked ? '#dc2626' : '#4f46e5', fontSize: 24 }} />
        </Box>
        <Box
          onClick={onClick}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onTouchStart={handleTouchStart} onTouchMove={handleTouchMove} onTouchEnd={handleTouchEnd}
          sx={{
            display: 'flex', alignItems: 'center', gap: 2,
            p: 2, borderRadius: 2.5, cursor: 'pointer',
            bgcolor: hovered ? (darkMode ? cfg.color + '08' : cfg.color + '04') : (darkMode ? '#1a1a2e' : '#fff'),
            border: `1.5px solid ${hovered ? cfg.color + '50' : (darkMode ? '#ffffff0e' : '#e8edf5')}`,
            transition: swiping ? 'none' : 'all 0.2s',
            transform: swiping ? `translateX(${swipeX}px)` : 'none',
            animation: `fadeUp 0.4s ease ${index * 0.04}s both`,
            
            background: hovered
              ? darkMode
                ? `linear-gradient(${darkMode ? '#1a1a2e' : '#fff'}, ${darkMode ? '#1a1a2e' : '#fff'}) padding-box, linear-gradient(135deg, ${cfg.color}, ${cfg.color}80) border-box`
                : `linear-gradient(#fff, #fff) padding-box, linear-gradient(135deg, ${cfg.color}, ${cfg.color}80) border-box`
              : undefined,
          }}>
          <Avatar sx={{ bgcolor: companyColor, width: 40, height: 40, fontSize: '0.75rem', fontWeight: 900, flexShrink: 0 }}>{COMPANY_INITIALS(item.company)}</Avatar>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.3 }}>
              <Typography sx={{ fontWeight: 800, fontSize: '0.9rem', color: darkMode ? '#f1f5f9' : '#0f172a', lineHeight: 1.3, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.title}</Typography>
              {item.isNew && <Box sx={{ px: 0.6, py: 0.15, borderRadius: 0.8, bgcolor: '#4f46e5', fontSize: '0.55rem', fontWeight: 900, color: '#fff', letterSpacing: 0.8, lineHeight: 1.6, flexShrink: 0 }}>NEW</Box>}
            </Box>
            <Typography variant="caption" sx={{ color: darkMode ? '#475569' : '#94a3b8', fontWeight: 500 }}>{item.company}</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexShrink: 0 }}>
            <Chip icon={cfg.icon} label={item.category} size="small" sx={{ bgcolor: darkMode ? cfg.darkBg : cfg.lightColor, color: cfg.color, fontWeight: 700, border: `1px solid ${cfg.color}30`, fontSize: '0.65rem', display: { xs: 'none', sm: 'flex' } }} />
            <Chip icon={<LocationOnIcon />} label={item.location} size="small" variant="outlined" sx={{ fontSize: '0.65rem', color: darkMode ? '#475569' : '#94a3b8', borderColor: darkMode ? '#1e293b' : '#e8edf5', display: { xs: 'none', md: 'flex' } }} />
            <Chip label={item.isPaid ? '💰 Paid' : 'Unpaid'} size="small" sx={{ fontSize: '0.65rem', bgcolor: item.isPaid ? (darkMode ? '#05966918' : '#f0fdf4') : 'transparent', color: item.isPaid ? '#059669' : (darkMode ? '#334155' : '#94a3b8'), border: `1px solid ${item.isPaid ? '#05966930' : (darkMode ? '#1e293b' : '#e8edf5')}`, fontWeight: 600 }} />
            <Typography variant="caption" sx={{ color: darkMode ? '#334155' : '#cbd5e1', fontWeight: 600, fontSize: '0.7rem', display: { xs: 'none', sm: 'block' }, whiteSpace: 'nowrap' }}>{formatPostedDate(item.postedDaysAgo)}</Typography>
            <Tooltip title={bookmarked ? 'Remove' : 'Save'}>
              <IconButton size="small" onClick={onToggleBookmark} sx={{ '&:hover': { bgcolor: cfg.color + '15' } }}>
                {bookmarked ? <BookmarkIcon fontSize="small" sx={{ color: cfg.color }} /> : <BookmarkBorderIcon fontSize="small" sx={{ color: darkMode ? '#475569' : '#cbd5e1' }} />}
              </IconButton>
            </Tooltip>
          </Box>
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={{ position: 'relative', borderRadius: 3, overflow: 'hidden' }}>
      <Box sx={{ position: 'absolute', inset: 0, borderRadius: 3, bgcolor: bookmarked ? '#dc262615' : '#4f46e515', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', pr: 2.5, opacity: swiping ? 1 : 0, transition: 'opacity 0.2s' }}>
        <BookmarkIcon sx={{ color: bookmarked ? '#dc2626' : '#4f46e5', fontSize: 28 }} />
      </Box>
      <Card
        onClick={onClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onTouchStart={handleTouchStart} onTouchMove={handleTouchMove} onTouchEnd={handleTouchEnd}
        sx={{
          height: '100%', display: 'flex', flexDirection: 'column', cursor: 'pointer',
          borderRadius: 3,
          bgcolor: darkMode ? '#1a1a2e' : '#fff',
          border: `1.5px solid ${hovered ? cfg.color + '60' : (darkMode ? '#ffffff0e' : '#e8edf5')}`,
          boxShadow: hovered
            ? `0 16px 48px ${cfg.color}18`
            : (darkMode ? 'none' : '0 1px 8px rgba(0,0,0,0.05)'),
          transition: swiping ? 'none' : 'all 0.25s cubic-bezier(0.4,0,0.2,1)',
          animation: `fadeUp 0.5s ease ${index * 0.07}s both`,
          position: 'relative',
          transform: swiping ? `translateX(${swipeX}px)` : (hovered ? 'translateY(-4px)' : 'translateY(0)'),
          '&::before': { content: '""', position: 'absolute', left: 0, top: 0, bottom: 0, width: '4px', background: cfg.color, opacity: hovered ? 1 : 0, transition: 'opacity 0.25s', borderRadius: '3px 0 0 3px' },
        }}>
        <CardContent sx={{ flexGrow: 1, p: 2.5 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Chip icon={cfg.icon} label={item.category} size="small"
                sx={{ bgcolor: hovered ? cfg.color : (darkMode ? cfg.darkBg : cfg.lightColor), color: hovered ? '#fff' : cfg.color, fontWeight: 700, border: `1px solid ${cfg.color}30`, fontSize: '0.7rem', transition: 'all 0.2s' }} />
              {item.isNew && (
                <Box sx={{ px: 0.8, py: 0.25, borderRadius: 1, bgcolor: '#4f46e5', fontSize: '0.58rem', fontWeight: 900, color: '#fff', letterSpacing: 0.8, lineHeight: 1.6, animation: 'new-pulse 2.5s ease-in-out infinite' }}>NEW</Box>
              )}
            </Box>
            <Tooltip title={bookmarked ? 'Remove' : 'Save'}>
              <IconButton size="small" onClick={onToggleBookmark} sx={{ '&:hover': { bgcolor: cfg.color + '15' }, transition: 'all 0.2s' }}>
                {bookmarked ? <BookmarkIcon fontSize="small" sx={{ color: cfg.color }} /> : <BookmarkBorderIcon fontSize="small" sx={{ color: darkMode ? '#475569' : '#cbd5e1' }} />}
              </IconButton>
            </Tooltip>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
            <Avatar sx={{ bgcolor: companyColor, width: 42, height: 42, fontSize: '0.8rem', fontWeight: 900, boxShadow: `0 4px 12px ${companyColor}35` }}>{COMPANY_INITIALS(item.company)}</Avatar>
            <Box>
              <Typography sx={{ fontSize: '0.95rem', fontWeight: 800, color: darkMode ? '#f1f5f9' : '#0f172a', lineHeight: 1.3 }}>{item.title}</Typography>
              <Typography variant="caption" sx={{ color: darkMode ? '#475569' : '#94a3b8', display: 'flex', alignItems: 'center', gap: 0.3, fontWeight: 500 }}>
                <BusinessIcon sx={{ fontSize: 11 }} /> {item.company}
              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }}>
            <Chip icon={<LocationOnIcon />} label={item.location} size="small" variant="outlined" sx={{ fontSize: '0.7rem', color: darkMode ? '#475569' : '#94a3b8', borderColor: darkMode ? '#1e293b' : '#e8edf5', fontWeight: 500 }} />
            <Chip label={item.isPaid ? '💰 Paid' : 'Unpaid'} size="small" sx={{ fontSize: '0.7rem', bgcolor: item.isPaid ? (darkMode ? '#05966918' : '#f0fdf4') : 'transparent', color: item.isPaid ? '#059669' : (darkMode ? '#334155' : '#94a3b8'), border: `1px solid ${item.isPaid ? '#05966930' : (darkMode ? '#1e293b' : '#e8edf5')}`, fontWeight: 600 }} />
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', pt: 1.5, borderTop: `1px solid ${darkMode ? '#ffffff08' : '#f8fafc'}` }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: darkMode ? '#334155' : '#cbd5e1' }}>
              <AccessTimeFilledIcon sx={{ fontSize: 12 }} />
              <Typography variant="caption" sx={{ fontWeight: 600, fontSize: '0.72rem' }}>{formatPostedDate(item.postedDaysAgo)}</Typography>
            </Box>
            <Box sx={{ overflow: 'hidden', maxWidth: hovered ? '120px' : '0px', opacity: hovered ? 1 : 0, transition: 'all 0.25s ease' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: cfg.color }}>
                <Typography variant="caption" sx={{ fontWeight: 800, fontSize: '0.78rem', whiteSpace: 'nowrap' }}>View Details</Typography>
                <ArrowRightAltIcon sx={{ fontSize: 16 }} />
              </Box>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}

// ─── Filter Drawer ─────────────────────────────────────────────────────────────

function FilterDrawer({ open, onClose, darkMode, category, setCategory, locationFilter, setLocationFilter, paidOnly, setPaidOnly, sortBy, setSortBy }: {
  open: boolean; onClose: () => void; darkMode: boolean; category: string; setCategory: (v: string) => void;
  locationFilter: string; setLocationFilter: (v: string) => void; paidOnly: boolean; setPaidOnly: (v: boolean) => void; sortBy: string; setSortBy: (v: string) => void;
}) {
  return (
    <Drawer anchor="bottom" open={open} onClose={onClose} slotProps={{ paper: { sx: { borderRadius: '20px 20px 0 0', bgcolor: darkMode ? '#13131f' : '#fff', p: 3 } } }}>
      <Box sx={{ width: 40, height: 4, bgcolor: darkMode ? '#334155' : '#e2e8f0', borderRadius: 2, mx: 'auto', mb: 3 }} />
      <Typography variant="h6" sx={{ fontWeight: 800, color: darkMode ? '#f1f5f9' : '#0f172a', mb: 3 }}>Filters & Sort</Typography>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <FormControl fullWidth size="small"><InputLabel>Category</InputLabel>
          <Select value={category} label="Category" onChange={(e) => setCategory(e.target.value)}>
            <MenuItem value="All">All Categories</MenuItem><MenuItem value="Internship">Internship</MenuItem><MenuItem value="Student Club">Student Club</MenuItem><MenuItem value="Part-time">Part-time</MenuItem>
          </Select>
        </FormControl>
        <FormControl fullWidth size="small"><InputLabel>Location</InputLabel>
          <Select value={locationFilter} label="Location" onChange={(e) => setLocationFilter(e.target.value)}>
            <MenuItem value="All">All Locations</MenuItem><MenuItem value="Remote">Remote</MenuItem><MenuItem value="On-Campus">On-Campus</MenuItem><MenuItem value="Hybrid">Hybrid</MenuItem>
          </Select>
        </FormControl>
        <FormControl fullWidth size="small"><InputLabel>Sort By</InputLabel>
          <Select value={sortBy} label="Sort By" onChange={(e) => setSortBy(e.target.value)}>
            <MenuItem value="default">Default</MenuItem>
            <MenuItem value="newest">Newest First</MenuItem>
            <MenuItem value="oldest">Oldest First</MenuItem>
            <MenuItem value="title-asc">Title A → Z</MenuItem>
            <MenuItem value="title-desc">Title Z → A</MenuItem>
            <MenuItem value="company">Company</MenuItem>
            <MenuItem value="paid-first">Paid First</MenuItem>
            <MenuItem value="category">Category</MenuItem>
          </Select>
        </FormControl>
        <FormControlLabel control={<Switch checked={paidOnly} onChange={(e) => setPaidOnly(e.target.checked)} sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: '#4f46e5' }, '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { bgcolor: '#4f46e5' } }} />}
          label={<Typography variant="body2" sx={{ fontWeight: 600 }}>Paid opportunities only</Typography>} />
        <Button variant="contained" fullWidth onClick={onClose} sx={{ borderRadius: 2, bgcolor: '#4f46e5', '&:hover': { bgcolor: '#4338ca' }, mt: 1, py: 1.3, fontWeight: 700, textTransform: 'none', fontSize: '0.95rem' }}>Apply Filters</Button>
      </Box>
    </Drawer>
  );
}

// ─── Toast Queue ───────────────────────────────────────────────────────────────

interface ToastItem { id: number; msg: string; type: 'success' | 'info'; }

function ToastStack({ toasts, onClose }: { toasts: ToastItem[]; onClose: (id: number) => void }) {
  return (
    <Box sx={{ position: 'fixed', bottom: 24, left: '50%', transform: 'translateX(-50%)', zIndex: 9999, display: 'flex', flexDirection: 'column', gap: 1, alignItems: 'center' }}>
      {toasts.map(t => (
        <Fade in key={t.id}>
          <Alert severity={t.type} variant="filled" onClose={() => onClose(t.id)} sx={{ borderRadius: 3, minWidth: 300, maxWidth: 420, boxShadow: '0 8px 32px rgba(0,0,0,0.15)', fontWeight: 600 }}>{t.msg}</Alert>
        </Fade>
      ))}
    </Box>
  );
}

// ─── Scroll To Top ─────────────────────────────────────────────────────────────

function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  if (!visible) return null;
  return (
    <Fade in={visible}>
      <Tooltip title="Back to top">
        <IconButton onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          sx={{ position: 'fixed', bottom: 88, right: 24, zIndex: 999, width: 44, height: 44, bgcolor: '#4f46e5', color: '#fff', boxShadow: '0 4px 20px rgba(79,70,229,0.4)', '&:hover': { bgcolor: '#4338ca', transform: 'translateY(-2px)' }, transition: 'all 0.2s' }}>
          <KeyboardArrowUpIcon />
        </IconButton>
      </Tooltip>
    </Fade>
  );
}

// ─── Nav Category Pills ────────────────────────────────────────────────────────

function NavCategoryPills({ category, setCategory, counts, darkMode }: {
  category: string; setCategory: (v: string) => void;
  counts: { internship: number; club: number; parttime: number }; darkMode: boolean;
}) {
  const pills = [
    { label: 'All', value: 'All', count: MOCK_DATA.length, color: '#4f46e5' },
    { label: 'Internships', value: 'Internship', count: counts.internship, color: '#4f46e5' },
    { label: 'Part-time', value: 'Part-time', count: counts.parttime, color: '#d97706' },
    { label: 'Clubs', value: 'Student Club', count: counts.club, color: '#059669' },
  ];
  return (
    <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
      {pills.map(pill => {
        const active = category === pill.value;
        return (
          <Box key={pill.value} onClick={() => setCategory(pill.value)}
            sx={{ display: 'flex', alignItems: 'center', gap: 0.6, px: 1.4, py: 0.5, borderRadius: 2, cursor: 'pointer', transition: 'all 0.18s', bgcolor: active ? pill.color : 'transparent', border: `1.5px solid ${active ? pill.color : (darkMode ? '#ffffff12' : '#e8edf5')}`, '&:hover': { bgcolor: active ? pill.color : (darkMode ? pill.color + '15' : pill.color + '10'), borderColor: pill.color } }}>
            <Typography sx={{ fontSize: '0.78rem', fontWeight: 700, lineHeight: 1, color: active ? '#fff' : (darkMode ? '#64748b' : '#64748b'), transition: 'color 0.18s' }}>{pill.label}</Typography>
            <Box sx={{ px: 0.6, py: 0.1, borderRadius: 0.8, bgcolor: active ? 'rgba(255,255,255,0.25)' : (darkMode ? '#ffffff10' : '#f1f5f9'), minWidth: 18, textAlign: 'center' }}>
              <Typography sx={{ fontSize: '0.65rem', fontWeight: 800, color: active ? '#fff' : (darkMode ? '#475569' : '#94a3b8'), lineHeight: 1.4 }}>{pill.count}</Typography>
            </Box>
          </Box>
        );
      })}
    </Box>
  );
}

// ─── Main Component ────────────────────────────────────────────────────────────

export default function OpportunityBoard() {
  const router    = useRouter();
  const pathname  = usePathname();
  const params    = useSearchParams();
  const isMobile  = useMediaQuery('(max-width:768px)');
  const searchRef = useRef<HTMLInputElement>(null);
  const heroRef   = useRef<HTMLDivElement>(null);

  const [search, setSearch]                     = useState(params.get('q') || '');
  const [category, setCategory]                 = useState(params.get('category') || 'All');
  const [locationFilter, setLocationFilter]     = useState(params.get('location') || 'All');
  const [paidOnly, setPaidOnly]                 = useState(params.get('paid') === 'true');
  const [sortBy, setSortBy]                     = useState(params.get('sort') || 'default');
  const [darkMode, setDarkMode]                 = useState(false);
  const [loading, setLoading]                   = useState(true);
  const [activeTab, setActiveTab]               = useState(0);
  const [drawerOpen, setDrawerOpen]             = useState(false);
  const [selectedItem, setSelectedItem]         = useState<Opportunity | null>(null);
  const [modalOpen, setModalOpen]               = useState(false);
  const [toasts, setToasts]                     = useState<ToastItem[]>([]);
  const [mounted, setMounted]                   = useState(false);
  const [bookmarks, setBookmarks] = useState<number[]>([]);
  const [showStickySearch, setShowStickySearch] = useState(false);
  const [listView, setListView]                 = useState(false);

  const dismissToast = useCallback((id: number) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

const addToast = useCallback((msg: string, type: 'success' | 'info') => {
  const id = Date.now();
  setToasts(prev => [...prev.slice(-2), { id, msg, type }]);
  setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 4000);
}, []);

  const handleShare = useCallback((item: Opportunity) => {
    const url = `${window.location.origin}${window.location.pathname}?listing=${item.id}`;
    navigator.clipboard.writeText(url).then(() => addToast('Link copied!', 'success')).catch(() => addToast('Could not copy link.', 'info'));
  }, [addToast]);

  useEffect(() => {
    const onScroll = () => {
      if (heroRef.current) setShowStickySearch(heroRef.current.getBoundingClientRect().bottom < 56);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && document.activeElement === searchRef.current) setSearch('');
      if (e.key === '/' && document.activeElement?.tagName !== 'INPUT') { e.preventDefault(); searchRef.current?.focus(); }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      const saved = localStorage.getItem('opp-bookmarks');
      if (saved) setBookmarks(JSON.parse(saved));
      setMounted(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => { const t = setTimeout(() => setLoading(false), 1400); return () => clearTimeout(t); }, []);
  useEffect(() => {
    if (mounted) localStorage.setItem('opp-bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks, mounted]);

  useEffect(() => {
    const p = new URLSearchParams();
    if (search) p.set('q', search);
    if (category !== 'All') p.set('category', category);
    if (locationFilter !== 'All') p.set('location', locationFilter);
    if (paidOnly) p.set('paid', 'true');
    if (sortBy !== 'default') p.set('sort', sortBy);
    const qs = p.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }, [search, category, locationFilter, paidOnly, sortBy, router, pathname]);

  const handleBookmarkToggle = useCallback((id: number) => {
    let wasBookmarked = false;
    let itemTitle = '';
    setBookmarks(prev => {
      wasBookmarked = prev.includes(id);
      itemTitle = MOCK_DATA.find(d => d.id === id)?.title ?? '';
      return wasBookmarked ? prev.filter(b => b !== id) : [...prev, id];
    });
    // Use setTimeout to run after state update, outside the render cycle
    setTimeout(() => {
      addToast(
        wasBookmarked ? `Removed "${itemTitle}"` : `Saved "${itemTitle}"`,
        wasBookmarked ? 'info' : 'success'
      );
    }, 0);
  }, [addToast]);

  const removeFilter = (f: string) => {
    if (f === category) setCategory('All');
    else if (f === locationFilter) setLocationFilter('All');
    else if (f === 'Paid only') setPaidOnly(false);
  };

  const activeFilters = [...(category !== 'All' ? [category] : []), ...(locationFilter !== 'All' ? [locationFilter] : []), ...(paidOnly ? ['Paid only'] : [])];
  const bookmarkCount = mounted ? bookmarks.length : 0;
  const sourceData    = activeTab === 0 ? MOCK_DATA : MOCK_DATA.filter(d => bookmarks.includes(d.id));

  const filteredData = sourceData.filter(item => {
    const q = search.toLowerCase();
    return (item.title.toLowerCase().includes(q) || item.company.toLowerCase().includes(q)) &&
      (category === 'All' || item.category === category) &&
      (locationFilter === 'All' || item.location === locationFilter) &&
      (!paidOnly || item.isPaid);
  }).sort((a, b) => {
    if (sortBy === 'newest')     return a.postedDaysAgo - b.postedDaysAgo;
    if (sortBy === 'oldest')     return b.postedDaysAgo - a.postedDaysAgo;
    if (sortBy === 'title-asc')  return a.title.localeCompare(b.title);
    if (sortBy === 'title-desc') return b.title.localeCompare(a.title);
    if (sortBy === 'company')    return a.company.localeCompare(b.company);
    if (sortBy === 'paid-first') return Number(b.isPaid) - Number(a.isPaid);
    if (sortBy === 'category')   return a.category.localeCompare(b.category);
    return 0;
  });

  const counts = { internship: MOCK_DATA.filter(d => d.category === 'Internship').length, club: MOCK_DATA.filter(d => d.category === 'Student Club').length, parttime: MOCK_DATA.filter(d => d.category === 'Part-time').length };

  const suggestions = MOCK_DATA
    .filter(d => !filteredData.includes(d))
    .map(d => d.title.split(' ')[0])
    .filter((v, i, a) => a.indexOf(v) === i)
    .slice(0, 4);

  // Build grouped items for category dividers
  const groupedItems: Array<{ type: 'divider'; category: string; count: number } | { type: 'item'; item: Opportunity; index: number }> = [];
  if (sortBy === 'category') {
    const cats = ['Internship', 'Student Club', 'Part-time'] as const;
    cats.forEach(cat => {
      const items = filteredData.filter(d => d.category === cat);
      if (items.length > 0) {
        groupedItems.push({ type: 'divider', category: cat, count: items.length });
        items.forEach((item, i) => groupedItems.push({ type: 'item', item, index: i }));
      }
    });
  } else {
    filteredData.forEach((item, i) => groupedItems.push({ type: 'item', item, index: i }));
  }

  const theme = createTheme({
    palette: {
      mode: darkMode ? 'dark' : 'light',
      primary: { main: '#4f46e5' },
      background: { default: darkMode ? '#0d0d1a' : '#f8fafc', paper: darkMode ? '#1a1a2e' : '#ffffff' }
    },
    typography: { fontFamily: 'inherit' },
    shape: { borderRadius: 12 }
  });

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ minHeight: '100vh', bgcolor: darkMode ? '#0d0d1a' : '#f8fafc', transition: 'background 0.3s' }}>

        {/* NAVBAR */}
        <Box sx={{ position: 'sticky', top: 0, zIndex: 100, bgcolor: darkMode ? 'rgba(13,13,26,0.95)' : 'rgba(255,255,255,0.95)', backdropFilter: 'blur(16px)', borderBottom: `1px solid ${darkMode ? '#ffffff0e' : '#f1f5f9'}` }}>
          <Box sx={{ maxWidth: 1200, mx: 'auto', px: { xs: 2, md: 4 }, py: 1.2, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexShrink: 0 }}>
              <Box sx={{ width: 30, height: 30, borderRadius: 1.5, bgcolor: '#4f46e5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <WorkIcon sx={{ color: '#fff', fontSize: 16 }} />
              </Box>
              <Typography sx={{ fontWeight: 900, fontSize: '1rem', letterSpacing: '-0.3px', color: darkMode ? '#f1f5f9' : '#0f172a' }}>
                <Box component="span" sx={{ color: '#4f46e5' }}>OFF</Box>CAMPUS
              </Typography>
            </Box>
            {!isMobile && <NavCategoryPills category={category} setCategory={setCategory} counts={counts} darkMode={darkMode} />}
            <Tooltip title={darkMode ? 'Light mode' : 'Dark mode'}>
              <IconButton onClick={() => setDarkMode(d => !d)} size="small" sx={{ bgcolor: darkMode ? '#1e1e2e' : '#f1f5f9', border: `1px solid ${darkMode ? '#ffffff10' : '#e2e8f0'}`, flexShrink: 0 }}>
                {darkMode ? <LightModeIcon sx={{ color: '#f59e0b', fontSize: 18 }} /> : <DarkModeIcon sx={{ color: '#4f46e5', fontSize: 18 }} />}
              </IconButton>
            </Tooltip>
          </Box>
        </Box>

        {/* STICKY SEARCH */}
        <StickySearchBar search={search} setSearch={setSearch} searchRef={searchRef}
          filteredCount={filteredData.length} totalCount={sourceData.length}
          isMobile={isMobile} darkMode={darkMode} visible={showStickySearch} />

        {/* HERO */}
        <Box ref={heroRef} sx={{
          borderBottom: `1px solid ${darkMode ? '#ffffff08' : '#f1f5f9'}`,
          pt: { xs: 6, md: 9 }, pb: { xs: 7, md: 10 }, px: { xs: 2, md: 4 },
          position: 'relative', overflow: 'hidden',
          // Aurora / animated mesh for dark mode, clean white for light
          bgcolor: darkMode ? 'transparent' : '#fff',
          background: darkMode
            ? 'linear-gradient(135deg, #0d0d1a 0%, #0d0d1a 100%)'
            : '#fff',
        }}>
          {/* Dark mode: aurora animated gradient */}
          {darkMode && (
            <Box sx={{
              position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none',
              background: 'linear-gradient(125deg, #0d0d1a 0%, #1a0a2e 25%, #0d1a2e 50%, #0a1a1a 75%, #0d0d1a 100%)',
              backgroundSize: '400% 400%',
              animation: 'aurora-shift 12s ease infinite',
            }} />
          )}
          {/* Dark mode: aurora color blobs */}
          {darkMode && <>
            <Box sx={{ position: 'absolute', top: '-10%', left: '20%', width: 500, height: 400, borderRadius: '50%', background: 'radial-gradient(ellipse, #4f46e530 0%, transparent 65%)', pointerEvents: 'none', zIndex: 0, filter: 'blur(40px)' }} />
            <Box sx={{ position: 'absolute', top: '20%', right: '10%', width: 400, height: 300, borderRadius: '50%', background: 'radial-gradient(ellipse, #7c3aed25 0%, transparent 65%)', pointerEvents: 'none', zIndex: 0, filter: 'blur(50px)' }} />
            <Box sx={{ position: 'absolute', bottom: '0%', left: '5%', width: 350, height: 250, borderRadius: '50%', background: 'radial-gradient(ellipse, #05966918 0%, transparent 65%)', pointerEvents: 'none', zIndex: 0, filter: 'blur(40px)' }} />
          </>}
          {/* Light mode: subtle dot grid */}
          {!darkMode && (
            <Box sx={{ position: 'absolute', inset: 0, pointerEvents: 'none', backgroundImage: 'radial-gradient(circle, #e2e8f0 1px, transparent 1px)', backgroundSize: '28px 28px', opacity: 0.8, zIndex: 0 }} />
          )}
          {/* Light mode: center glow */}
          {!darkMode && (
            <Box sx={{ position: 'absolute', top: '10%', left: '50%', transform: 'translateX(-50%)', width: 600, height: 300, borderRadius: '50%', background: 'radial-gradient(ellipse, #4f46e508 0%, transparent 70%)', pointerEvents: 'none', zIndex: 0 }} />
          )}

          <Box sx={{ maxWidth: 1200, mx: 'auto', position: 'relative', zIndex: 1 }}>
            <Grid container spacing={{ xs: 4, md: 8 }} sx={{ alignItems: 'center' }}>
              <Grid size={{ xs: 12, md: 6 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2.5 }}>
                  <Box sx={{ width: 28, height: 2, bgcolor: '#4f46e5', borderRadius: 1 }} />
                  <Typography variant="overline" sx={{ fontWeight: 800, color: '#4f46e5', letterSpacing: 3, fontSize: '0.7rem' }}>STUDENT OPPORTUNITY BOARD</Typography>
                </Box>
                <Typography sx={{ fontWeight: 900, lineHeight: 1.05, mb: 2, fontSize: { xs: '2.4rem', md: '3.6rem' }, letterSpacing: '-2px', color: darkMode ? '#f8fafc' : '#0f172a' }}>
                  Find your<br />
                  {/* Animated shimmer gradient on headline */}
                  <Box component="span" sx={{
                    background: 'linear-gradient(90deg, #4f46e5, #7c3aed, #a855f7, #4f46e5)',
                    backgroundSize: '300% 100%',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    animation: 'headline-shimmer 4s ease infinite',
                  }}>next move.</Box>
                </Typography>
                <Typography variant="body1" sx={{ color: darkMode ? '#64748b' : '#64748b', lineHeight: 1.8, mb: 4, maxWidth: 460, fontSize: '1.05rem' }}>
                  Internships, part-time roles, and student clubs — curated for ambitious students across Egypt.
                </Typography>
                <SearchBar search={search} setSearch={setSearch} searchRef={searchRef}
                  filteredCount={filteredData.length} totalCount={sourceData.length}
                  isMobile={isMobile} darkMode={darkMode} />
                <CompanyLogosRow darkMode={darkMode} />
              </Grid>
              {!isMobile && (
                <Grid size={{ md: 6 }}>
                <Box sx={{ pl: { md: 4 }, pr: { md: 2 }, pt: 2, pb: 4 }}><HeroPreviewCard darkMode={darkMode} onCardClick={(item) => { setSelectedItem(item); setModalOpen(true); }} /></Box>                </Grid>
              )}
            </Grid>
          </Box>
        </Box>

        {/* CONTENT */}
        <Box sx={{ maxWidth: 1200, mx: 'auto', px: { xs: 2, md: 4 }, py: 5 }}>

          {/* Stats */}
          <Grid container spacing={2} sx={{ mb: 4 }}>
            {[
              { label: 'Total Listings', value: MOCK_DATA.length, color: '#4f46e5', sub: 'opportunities' },
              { label: 'Internships', value: counts.internship, color: '#4f46e5', sub: 'open roles' },
              { label: 'Part-time Jobs', value: counts.parttime, color: '#d97706', sub: 'flexible hours' },
              { label: 'Student Clubs', value: counts.club, color: '#059669', sub: 'on campus' },
              { label: 'Saved', value: bookmarkCount, color: '#db2777', sub: 'bookmarked' },
            ].map(stat => (
              <Grid size={{ xs: 6, sm: 4, md: 'auto' }} key={stat.label} sx={{ flex: { md: '1 1 0' } }}>
                <Box sx={{ p: 2.5, borderRadius: 3, textAlign: 'center', bgcolor: darkMode ? '#1a1a2e' : '#fff', border: `1px solid ${darkMode ? '#ffffff0e' : '#e8edf5'}`, boxShadow: darkMode ? 'none' : '0 1px 8px rgba(0,0,0,0.04)', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-2px)' } }}>
                  <AnimatedCounter target={stat.value} color={stat.color} />
                  <Typography variant="body2" sx={{ fontWeight: 700, color: darkMode ? '#94a3b8' : '#334155', mt: 0.5 }}>{stat.label}</Typography>
                  <Typography variant="caption" sx={{ color: darkMode ? '#334155' : '#cbd5e1', fontWeight: 500 }}>{stat.sub}</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>

          {/* Tabs */}
          <Tabs value={activeTab} onChange={(_, v) => setActiveTab(v)} sx={{ mb: 3, '& .MuiTabs-indicator': { bgcolor: '#4f46e5', height: 3, borderRadius: 2 }, '& .MuiTab-root': { color: darkMode ? '#475569' : '#94a3b8', fontWeight: 700, textTransform: 'none', fontSize: '0.95rem' }, '& .Mui-selected': { color: '#4f46e5 !important' } }}>
            <Tab label="All Opportunities" />
            <Tab label={`Saved${bookmarkCount > 0 ? ` (${bookmarkCount})` : ''}`} />
          </Tabs>

          {/* Glassmorphism filter bar + view toggle */}
          {!isMobile ? (
            <Box sx={{
              display: 'flex', gap: 2, flexWrap: 'wrap', mb: 2.5,
              p: 2, borderRadius: 3,
              // Glassmorphism
              bgcolor: darkMode ? 'rgba(26,26,46,0.7)' : 'rgba(255,255,255,0.7)',
              backdropFilter: 'blur(12px)',
              border: `1px solid ${darkMode ? '#ffffff10' : '#e8edf5'}`,
              boxShadow: darkMode
                ? '0 4px 24px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.05)'
                : '0 4px 24px rgba(79,70,229,0.06), inset 0 1px 0 rgba(255,255,255,0.8)',
              background: darkMode
                ? 'linear-gradient(135deg, rgba(26,26,46,0.8), rgba(13,13,26,0.6))'
                : 'linear-gradient(135deg, rgba(255,255,255,0.9), rgba(248,250,252,0.7))',
              alignItems: 'center',
            }}>
              <FormControl size="small" sx={{ minWidth: 145 }}><InputLabel>Category</InputLabel>
                <Select value={category} label="Category" onChange={(e) => setCategory(e.target.value)}>
                  <MenuItem value="All">All Categories</MenuItem><MenuItem value="Internship">Internship</MenuItem><MenuItem value="Student Club">Student Club</MenuItem><MenuItem value="Part-time">Part-time</MenuItem>
                </Select>
              </FormControl>
              <FormControl size="small" sx={{ minWidth: 145 }}><InputLabel>Location</InputLabel>
                <Select value={locationFilter} label="Location" onChange={(e) => setLocationFilter(e.target.value)}>
                  <MenuItem value="All">All Locations</MenuItem><MenuItem value="Remote">Remote</MenuItem><MenuItem value="On-Campus">On-Campus</MenuItem><MenuItem value="Hybrid">Hybrid</MenuItem>
                </Select>
              </FormControl>
              <FormControl size="small" sx={{ minWidth: 155 }}>
                <InputLabel><Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}><SortIcon sx={{ fontSize: 14 }} /> Sort By</Box></InputLabel>
                <Select value={sortBy} label="Sort By" onChange={(e) => setSortBy(e.target.value)}>
                  <MenuItem value="default">Default</MenuItem>
                  <MenuItem value="newest">Newest First</MenuItem>
                  <MenuItem value="oldest">Oldest First</MenuItem>
                  <MenuItem value="title-asc">Title A → Z</MenuItem>
                  <MenuItem value="title-desc">Title Z → A</MenuItem>
                  <MenuItem value="company">Company</MenuItem>
                  <MenuItem value="paid-first">Paid First</MenuItem>
                  <MenuItem value="category">Category</MenuItem>
                </Select>
              </FormControl>
              <FormControlLabel control={<Switch checked={paidOnly} onChange={(e) => setPaidOnly(e.target.checked)} sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: '#4f46e5' }, '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { bgcolor: '#4f46e5' } }} />}
                label={<Typography variant="body2" sx={{ fontWeight: 700, color: darkMode ? '#94a3b8' : '#64748b' }}>Paid only</Typography>} sx={{ ml: 0 }} />
              {/* View toggle */}
              <Box sx={{ ml: 'auto', display: 'flex', gap: 0.5, bgcolor: darkMode ? '#0d0d1a' : '#f1f5f9', borderRadius: 1.5, p: 0.4 }}>
                <Tooltip title="Grid view">
                  <IconButton size="small" onClick={() => setListView(false)}
                    sx={{ borderRadius: 1.2, bgcolor: !listView ? '#4f46e5' : 'transparent', color: !listView ? '#fff' : (darkMode ? '#475569' : '#94a3b8'), '&:hover': { bgcolor: !listView ? '#4f46e5' : (darkMode ? '#ffffff10' : '#e2e8f0') }, transition: 'all 0.15s' }}>
                    <GridViewIcon sx={{ fontSize: 17 }} />
                  </IconButton>
                </Tooltip>
                <Tooltip title="List view">
                  <IconButton size="small" onClick={() => setListView(true)}
                    sx={{ borderRadius: 1.2, bgcolor: listView ? '#4f46e5' : 'transparent', color: listView ? '#fff' : (darkMode ? '#475569' : '#94a3b8'), '&:hover': { bgcolor: listView ? '#4f46e5' : (darkMode ? '#ffffff10' : '#e2e8f0') }, transition: 'all 0.15s' }}>
                    <ViewListIcon sx={{ fontSize: 17 }} />
                  </IconButton>
                </Tooltip>
              </Box>
            </Box>
          ) : (
            <Box sx={{ mb: 2.5, display: 'flex', gap: 1 }}>
              <Button variant="outlined" fullWidth onClick={() => setDrawerOpen(true)} startIcon={<TuneIcon />}
                sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 700, py: 1.2, borderColor: activeFilters.length > 0 ? '#4f46e5' : (darkMode ? '#1e293b' : '#e2e8f0'), color: activeFilters.length > 0 ? '#4f46e5' : (darkMode ? '#64748b' : '#64748b') }}>
                Filters {activeFilters.length > 0 && `(${activeFilters.length})`}
              </Button>
              <Box sx={{ display: 'flex', gap: 0.5, bgcolor: darkMode ? '#1a1a2e' : '#f1f5f9', borderRadius: 2, p: 0.5, border: `1px solid ${darkMode ? '#ffffff0e' : '#e8edf5'}` }}>
                <IconButton size="small" onClick={() => setListView(false)} sx={{ borderRadius: 1.2, bgcolor: !listView ? '#4f46e5' : 'transparent', color: !listView ? '#fff' : (darkMode ? '#475569' : '#94a3b8'), transition: 'all 0.15s' }}>
                  <GridViewIcon sx={{ fontSize: 17 }} />
                </IconButton>
                <IconButton size="small" onClick={() => setListView(true)} sx={{ borderRadius: 1.2, bgcolor: listView ? '#4f46e5' : 'transparent', color: listView ? '#fff' : (darkMode ? '#475569' : '#94a3b8'), transition: 'all 0.15s' }}>
                  <ViewListIcon sx={{ fontSize: 17 }} />
                </IconButton>
              </Box>
            </Box>
          )}

          {/* Active filter chips */}
          {activeFilters.length > 0 && (
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2, alignItems: 'center' }}>
              <Typography variant="caption" sx={{ color: '#94a3b8', display: 'flex', alignItems: 'center', gap: 0.5, fontWeight: 600 }}><FilterListIcon sx={{ fontSize: 14 }} /> Active:</Typography>
              {activeFilters.map(f => <Chip key={f} label={f} size="small" onDelete={() => removeFilter(f)} sx={{ bgcolor: '#4f46e510', color: '#4f46e5', border: '1px solid #4f46e525', fontWeight: 700 }} />)}
              <Chip label="Clear all" size="small" onClick={() => { setCategory('All'); setLocationFilter('All'); setPaidOnly(false); }} sx={{ color: '#dc2626', border: '1px solid #dc262625', bgcolor: '#dc262610', fontWeight: 700 }} />
            </Box>
          )}

          {/* Results count */}
          <Typography variant="body2" sx={{ color: darkMode ? '#334155' : '#94a3b8', mb: 3, fontWeight: 600 }}>
            Showing <Box component="span" sx={{ fontWeight: 800, color: darkMode ? '#64748b' : '#64748b' }}>{filteredData.length}</Box> of <Box component="span" sx={{ fontWeight: 800, color: darkMode ? '#64748b' : '#64748b' }}>{sourceData.length}</Box> opportunities
            {sortBy !== 'default' && <Box component="span" sx={{ color: '#4f46e5', fontWeight: 700 }}> · sorted by {sortBy.replace('-', ' ')}</Box>}
          </Typography>

          {/* Grid / List */}
          <Grid container spacing={listView ? 1.5 : 2.5}>
            {loading
              ? Array.from({ length: 6 }).map((_, i) => (
                  <Grid size={{ xs: 12, sm: listView ? 12 : 6, md: listView ? 12 : 4 }} key={i}>
                    <SkeletonCard darkMode={darkMode} />
                  </Grid>
                ))
              : filteredData.length === 0
              ? (
                <Grid size={{ xs: 12 }}>
                  <Box sx={{ textAlign: 'center', py: 8, bgcolor: darkMode ? '#1a1a2e' : '#fff', borderRadius: 4, border: `2px dashed ${darkMode ? '#1e293b' : '#e2e8f0'}`, px: 3 }}>
                    {activeTab === 1 ? (
                      <>
                        <Typography sx={{ fontSize: '3rem', mb: 1.5 }}>🔖</Typography>
                        <Typography variant="h6" sx={{ fontWeight: 800, color: darkMode ? '#334155' : '#cbd5e1', mb: 1 }}>Nothing saved yet</Typography>
                        <Typography variant="body2" sx={{ color: darkMode ? '#1e293b' : '#94a3b8', mb: 3, maxWidth: 300, mx: 'auto' }}>Browse opportunities and bookmark anything that catches your eye.</Typography>
                        <Button variant="contained" onClick={() => setActiveTab(0)} endIcon={<ArrowForwardIcon />} sx={{ borderRadius: 2, bgcolor: '#4f46e5', '&:hover': { bgcolor: '#4338ca' }, textTransform: 'none', fontWeight: 700 }}>Browse Opportunities</Button>
                      </>
                    ) : (
                      <>
                        <Typography sx={{ fontSize: '3rem', mb: 1.5 }}>🔍</Typography>
                        <Typography variant="h6" sx={{ fontWeight: 800, color: darkMode ? '#334155' : '#cbd5e1', mb: 1 }}>No results for {`“${search}”`}</Typography>
                        <Typography variant="body2" sx={{ color: darkMode ? '#1e293b' : '#94a3b8', mb: 3 }}>Try adjusting your filters or search something else.</Typography>
                        <Button variant="outlined" onClick={() => setSearch('')} sx={{ borderRadius: 2, borderColor: '#4f46e5', color: '#4f46e5', textTransform: 'none', fontWeight: 700, mb: suggestions.length > 0 ? 3 : 0 }}>Clear search</Button>
                        {suggestions.length > 0 && (
                          <Box>
                            <Typography variant="caption" sx={{ color: darkMode ? '#334155' : '#94a3b8', fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', display: 'block', mb: 1.5 }}>Try searching for</Typography>
                            <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center', flexWrap: 'wrap' }}>
                              {suggestions.map(s => <Chip key={s} label={s} size="small" onClick={() => setSearch(s)} sx={{ bgcolor: '#4f46e510', color: '#4f46e5', border: '1px solid #4f46e525', fontWeight: 700, cursor: 'pointer', '&:hover': { bgcolor: '#4f46e520' } }} />)}
                            </Box>
                          </Box>
                        )}
                      </>
                    )}
                  </Box>
                </Grid>
              )
              : groupedItems.map((entry) =>
                  entry.type === 'divider'
                    ? <CategoryDivider key={`div-${entry.category}`} category={entry.category} count={entry.count} darkMode={darkMode} />
                    : (
                      <Grid size={{ xs: 12, sm: listView ? 12 : 6, md: listView ? 12 : 4 }} key={entry.item.id}>
                        <OpportunityCard
                          item={entry.item} index={entry.index} darkMode={darkMode} listView={listView}
                          bookmarked={mounted && bookmarks.includes(entry.item.id)}
                          onToggleBookmark={(e) => { e.stopPropagation(); handleBookmarkToggle(entry.item.id); }}
                          onClick={() => { setSelectedItem(entry.item); setModalOpen(true); }}
                        />
                      </Grid>
                    )
                )
            }
          </Grid>
        </Box>

        <DetailModal item={selectedItem} open={modalOpen} onClose={() => setModalOpen(false)}
          bookmarked={mounted && selectedItem ? bookmarks.includes(selectedItem.id) : false}
          onToggleBookmark={() => selectedItem && handleBookmarkToggle(selectedItem.id)}
          onShare={() => selectedItem && handleShare(selectedItem)} darkMode={darkMode} />
        <FilterDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} darkMode={darkMode}
          category={category} setCategory={setCategory} locationFilter={locationFilter} setLocationFilter={setLocationFilter}
          paidOnly={paidOnly} setPaidOnly={setPaidOnly} sortBy={sortBy} setSortBy={setSortBy} />
        <ToastStack toasts={toasts} onClose={dismissToast} />
        <ScrollToTop />
      </Box>
    </ThemeProvider>
  );
}