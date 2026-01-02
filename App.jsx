import React, { useState, useEffect } from 'react';

const NurseryTracker = () => {
  // Initialize state from localStorage or defaults
  const getInitialPlants = () => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('nursery-plants');
      if (saved) return JSON.parse(saved);
    }
    return [
      // MOTHERS
      { id: 'M-01', name: 'Pink Princess (2 plants in 1 pot)', variegation: 'pink sectoring / marbling (stable breeder)', source: '', category: 'mother', location: '', rootStatus: 'established', notes: 'Shared pot; main PPP production line', sellable: 'Mother NFS' },
      { id: 'M-02', name: 'Strawberry Shake', variegation: 'cream/yellow/red/pink variegation', source: 'Mad Variegated Foliage', category: 'mother', location: 'Table / thebasements', rootStatus: 'established', notes: 'Primary Strawberry Shake line. 10 leaves. Mites treated 10/26/25', sellable: 'Mother NFS' },
      { id: 'M-03', name: 'Caramel Marble (A)', variegation: 'caramel / cream / yellow pattern', source: 'injungles', category: 'mother', location: '', rootStatus: 'recovering', notes: 'Recently chopped; regrowing for future cuts', sellable: 'Mother NFS' },
      { id: 'M-04', name: 'Caramel Marble (B)', variegation: 'caramel / cream / yellow pattern', source: 'injungles', category: 'mother', location: '', rootStatus: 'recovering', notes: 'Second Caramel Marble line; also just chopped', sellable: 'Mother NFS' },
      // CANDIDATES
      { id: 'C-01', name: 'Orange Princess (A)', variegation: 'yellow/orange/pink/cream', source: '', category: 'candidate', location: '', rootStatus: 'established', notes: 'Established/Growing', sellable: 'Not Yet' },
      { id: 'C-02', name: 'Orange Princess (B)', variegation: 'yellow/red/green/purple', source: '', category: 'candidate', location: '', rootStatus: '', notes: '', sellable: 'Not Yet' },
      { id: 'C-03', name: 'Scarlett Princess', variegation: 'green/white/pink/purple', source: '', category: 'candidate', location: '', rootStatus: 'established', notes: 'Established/Growing', sellable: 'Not Yet' },
      { id: 'C-04', name: 'Green Congo True', variegation: 'green/white/yellow/cream', source: '', category: 'candidate', location: '', rootStatus: 'established', notes: 'Established/Growing', sellable: 'Not Yet' },
      // ACTIVE
      { id: 'P-01', name: 'Princess of Fire', variegation: '', source: 'Orange Lake Nursery', category: 'active', location: '', rootStatus: '', notes: '', sellable: 'Not Yet' },
      { id: 'P-05', name: 'Tortum x Florida Beauty', variegation: 'white/yellow/cream', source: '', category: 'active', location: '', rootStatus: 'established', notes: 'Established/Growing', sellable: 'Not Yet' },
      { id: 'P-06', name: 'Emerald King', variegation: 'white/yellow/cream', source: "Brady's Plant Exchange", category: 'active', location: 'Top tent', rootStatus: '', notes: '', sellable: 'Not Yet' },
      { id: 'P-09', name: 'Gloriosum (A)', variegation: '', source: '', category: 'active', location: 'Top tent', rootStatus: '', notes: '', sellable: 'Not Yet' },
      { id: 'P-10', name: 'Gloriosum (B)', variegation: '', source: '', category: 'active', location: 'Table', rootStatus: '', notes: '', sellable: 'Not Yet' },
      { id: 'P-11', name: 'Red Anderson', variegation: '', source: '', category: 'active', location: '', rootStatus: '', notes: '', sellable: 'Not Yet' },
      { id: 'P-20', name: 'Red Congo (A)', variegation: '', source: '', category: 'active', location: '', rootStatus: 'established', notes: '', sellable: 'Not Yet' },
      { id: 'P-22', name: 'Yellow Congo (A)', variegation: '', source: '', category: 'active', location: '', rootStatus: 'established', notes: 'Established/Growing', sellable: 'Not Yet' },
      { id: 'P-25', name: 'Ismaelli', variegation: '', source: '', category: 'active', location: '', rootStatus: 'established', notes: '', sellable: 'Not Yet' },
      // REHAB
      { id: 'P-02', name: 'Emerald Queen (A)', variegation: '', source: '', category: 'rehab', location: 'Table', rootStatus: 'established', notes: '', sellable: 'Not Yet' },
      { id: 'P-03', name: 'Emerald Queen (B)', variegation: '', source: 'RPF', category: 'rehab', location: '', rootStatus: 'established', notes: 'Established/Growing', sellable: 'Not Yet' },
      { id: 'P-04a', name: 'Emerald Queen (C)', variegation: '', source: '', category: 'rehab', location: 'Downstairs', rootStatus: 'established', notes: '', sellable: 'Not Yet' },
      { id: 'P-04b', name: 'Emerald Ice', variegation: 'white/green', source: 'thebasements', category: 'rehab', location: '', rootStatus: '', notes: '', sellable: 'Not Yet' },
      { id: 'P-07', name: 'Pink Princess Mutation', variegation: 'pink/black/outer', source: 'thebasements', category: 'rehab', location: 'Bottom tent', rootStatus: '', notes: '', sellable: 'Not Yet' },
      { id: 'P-08', name: 'Princess of Fire', variegation: 'scarlet/orange/purple/red', source: '', category: 'rehab', location: '', rootStatus: '', notes: '', sellable: 'Not Yet' },
      { id: 'P-12', name: 'Silver Sword', variegation: '', source: '', category: 'rehab', location: 'Top tent', rootStatus: '', notes: '', sellable: 'Not Yet' },
      { id: 'P-13', name: 'Heartleaf hederaceum (half leaf)', variegation: '', source: '', category: 'rehab', location: 'Mini prop', rootStatus: 'lightly rooted', notes: '', sellable: 'Not Yet' },
      { id: 'P-15', name: 'Albo/Pink Micans', variegation: '', source: '', category: 'rehab', location: '', rootStatus: 'sprouting', notes: '', sellable: 'Not Yet' },
      { id: 'P-17', name: 'Caramel Marble Fire Tiger', variegation: '', source: '', category: 'rehab', location: '', rootStatus: '', notes: '', sellable: 'Not Yet' },
      { id: 'P-26', name: 'Persimmon Princess', variegation: '', source: '', category: 'rehab', location: '', rootStatus: '', notes: '', sellable: 'Not Yet' },
      { id: 'P-27', name: 'Pink Princess Galaxy', variegation: '', source: 'thebasements', category: 'rehab', location: '', rootStatus: '', notes: '', sellable: 'Not Yet' },
      // FRESH
      { id: 'P-18', name: 'Squamiferum', variegation: '', source: '', category: 'fresh', location: '', rootStatus: 'lightly rooted', notes: '', sellable: 'Not Yet' },
      { id: 'P-19', name: 'Florida Beauty', variegation: '', source: '', category: 'fresh', location: '', rootStatus: '', notes: '', sellable: 'Not Yet' },
      { id: 'P-21', name: 'Red Congo (B)', variegation: '', source: '', category: 'fresh', location: '', rootStatus: 'lightly rooted', notes: '', sellable: 'Not Yet' },
      { id: 'P-23', name: 'Yellow Congo (B)', variegation: '', source: '', category: 'fresh', location: '', rootStatus: 'lightly rooted', notes: '', sellable: 'Not Yet' },
      { id: 'P-24', name: 'White Princess Aurea', variegation: '', source: '', category: 'fresh', location: '', rootStatus: 'lightly rooted', notes: '', sellable: 'Not Yet' },
      { id: 'P-28', name: 'Pandiferum', variegation: '', source: 'thebasements', category: 'fresh', location: '', rootStatus: 'lightly rooted', notes: 'Fresh, Active', sellable: 'Not Yet' },
      { id: 'P-29', name: 'Billietiae', variegation: '', source: 'thebasements', category: 'fresh', location: '', rootStatus: 'lightly rooted', notes: 'Fresh, Active', sellable: 'Not Yet' },
    ];
  };

  const getInitialWishlist = () => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('nursery-wishlist');
      if (saved) return JSON.parse(saved);
    }
    return [
      { id: 'W-01', name: 'Brown Beauty', status: 'rehab', notes: 'Cutting in rehab', priceRange: '', source: '', type: 'wishlist' },
      { id: 'W-02', name: 'Olympiad', status: 'wanted', notes: '', priceRange: '', source: '', type: 'wishlist' },
      { id: 'W-03', name: 'Yellow Flame', status: 'wanted', notes: '', priceRange: '', source: '', type: 'wishlist' },
      { id: 'W-04', name: 'Tortum', status: 'wanted', notes: '', priceRange: '', source: '', type: 'wishlist' },
      { id: 'W-05', name: 'Albo Tortum', status: 'wanted', notes: '', priceRange: '', source: '', type: 'wishlist' },
      { id: 'W-06', name: 'Melinonii', status: 'wanted', notes: '', priceRange: '', source: '', type: 'wishlist' },
      { id: 'W-07', name: 'Moonlight', status: 'wanted', notes: '', priceRange: '', source: '', type: 'wishlist' },
      { id: 'W-08', name: 'Whipple Way', status: 'wanted', notes: '', priceRange: '', source: '', type: 'wishlist' },
      { id: 'W-09', name: 'Imperial Red', status: 'wanted', notes: '', priceRange: '', source: '', type: 'wishlist' },
      { id: 'W-10', name: 'Jennifer', status: 'wanted', notes: '', priceRange: '', source: '', type: 'wishlist' },
      { id: 'W-11', name: 'Albo Billie', status: 'wanted', notes: '', priceRange: '', source: '', type: 'wishlist' },
      { id: 'W-12', name: 'Orange Melano', status: 'wanted', notes: '', priceRange: '', source: '', type: 'wishlist' },
      { id: 'W-13', name: 'Golden Dragon', status: 'wanted', notes: '', priceRange: '', source: '', type: 'wishlist' },
      { id: 'W-14', name: 'Atabapoense Pink', status: 'wanted', notes: '', priceRange: '', source: '', type: 'wishlist' },
      { id: 'W-15', name: 'Black Cardinal', status: 'wanted', notes: '', priceRange: '', source: '', type: 'wishlist' },
      { id: 'W-16', name: 'White Wizard Aurea', status: 'rehab', notes: 'Cutting in rehab', priceRange: '', source: '', type: 'wishlist' },
      { id: 'W-17', name: 'White Knight Aurea', status: 'wanted', notes: '', priceRange: '', source: '', type: 'wishlist' },
      { id: 'W-18', name: 'White Knight Quad Color (Skittlez)', status: 'wanted', notes: '', priceRange: '', source: '', type: 'wishlist' },
    ];
  };

  const [plants, setPlants] = useState(getInitialPlants);
  const [wishlist, setWishlist] = useState(getInitialWishlist);

  // Save to localStorage whenever data changes
  useEffect(() => {
    localStorage.setItem('nursery-plants', JSON.stringify(plants));
  }, [plants]);

  useEffect(() => {
    localStorage.setItem('nursery-wishlist', JSON.stringify(wishlist));
  }, [wishlist]);
  
  const [activeTab, setActiveTab] = useState('collection');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});
  const [showAddForm, setShowAddForm] = useState(false);
  const [newPlant, setNewPlant] = useState({
    id: '', name: '', variegation: '', source: '', category: 'active', location: '', rootStatus: '', notes: '', sellable: 'Not Yet'
  });

  // Wishlist add/edit state
  const [showWishlistAddForm, setShowWishlistAddForm] = useState(false);
  const [newWishlistItem, setNewWishlistItem] = useState({
    name: '', status: 'wanted', notes: '', priceRange: '', source: ''
  });
  const [editingWishlistId, setEditingWishlistId] = useState(null);
  const [editWishlistData, setEditWishlistData] = useState({});

  // Compare state
  const [compareSlot1, setCompareSlot1] = useState(null);
  const [compareSlot2, setCompareSlot2] = useState(null);
  const [compareSearch, setCompareSearch] = useState('');

  // Data management
  const [showDataMenu, setShowDataMenu] = useState(false);

  const categoryConfig = {
    mother: { label: 'Mother', color: 'bg-amber-100 text-amber-800 border-amber-300', icon: '👑', description: 'Production stock - NFS' },
    candidate: { label: 'Candidate', color: 'bg-violet-100 text-violet-800 border-violet-300', icon: '⭐', description: 'Potential mothers' },
    active: { label: 'Active', color: 'bg-emerald-100 text-emerald-800 border-emerald-300', icon: '🌿', description: 'Healthy & growing' },
    rehab: { label: 'Rehab', color: 'bg-orange-100 text-orange-800 border-orange-300', icon: '🩹', description: 'Recovering' },
    fresh: { label: 'Fresh', color: 'bg-sky-100 text-sky-800 border-sky-300', icon: '🌱', description: 'New arrivals' },
  };

  const rootStatusConfig = {
    'established': { label: 'Established', color: 'text-emerald-600' },
    'recovering': { label: 'Recovering', color: 'text-amber-600' },
    'lightly rooted': { label: 'Lightly Rooted', color: 'text-sky-600' },
    'sprouting': { label: 'Sprouting', color: 'text-violet-600' },
    '': { label: 'Unknown', color: 'text-gray-400' }
  };

  const wishlistStatusConfig = {
    wanted: { label: 'Wanted', color: 'bg-emerald-100 text-emerald-800', icon: '🎯' },
    rehab: { label: 'In Rehab', color: 'bg-amber-100 text-amber-800', icon: '⚠️' },
    sourcing: { label: 'Sourcing', color: 'bg-blue-100 text-blue-800', icon: '🔍' },
    ordered: { label: 'Ordered', color: 'bg-violet-100 text-violet-800', icon: '📦' },
  };

  const getCounts = () => {
    const counts = { all: plants.length };
    Object.keys(categoryConfig).forEach(cat => {
      counts[cat] = plants.filter(p => p.category === cat).length;
    });
    return counts;
  };

  const counts = getCounts();

  const filteredPlants = plants
    .filter(p => categoryFilter === 'all' || p.category === categoryFilter)
    .filter(p => 
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.variegation.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.id.toLowerCase().includes(searchTerm.toLowerCase())
    );

  const filteredWishlist = wishlist.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const allPlantsForCompare = [
    ...plants.map(p => ({ ...p, type: 'collection' })),
    ...wishlist.map(w => ({ ...w, type: 'wishlist' }))
  ].filter(p => 
    p.name.toLowerCase().includes(compareSearch.toLowerCase())
  );

  const generateNextId = () => {
    const existingIds = plants.map(p => {
      const match = p.id.match(/P-(\d+)/);
      return match ? parseInt(match[1]) : 0;
    });
    const maxId = Math.max(...existingIds, 0);
    return `P-${String(maxId + 1).padStart(2, '0')}`;
  };

  const generateNextWishlistId = () => {
    const existingIds = wishlist.map(w => {
      const match = w.id.match(/W-(\d+)/);
      return match ? parseInt(match[1]) : 0;
    });
    const maxId = Math.max(...existingIds, 0);
    return `W-${String(maxId + 1).padStart(2, '0')}`;
  };

  const addPlant = () => {
    if (newPlant.name.trim()) {
      const id = newPlant.id || generateNextId();
      setPlants([...plants, { ...newPlant, id, name: newPlant.name.trim() }]);
      setNewPlant({ id: '', name: '', variegation: '', source: '', category: 'active', location: '', rootStatus: '', notes: '', sellable: 'Not Yet' });
      setShowAddForm(false);
    }
  };

  const addWishlistItem = () => {
    if (newWishlistItem.name.trim()) {
      const id = generateNextWishlistId();
      setWishlist([...wishlist, { 
        ...newWishlistItem, 
        id, 
        name: newWishlistItem.name.trim(),
        type: 'wishlist'
      }]);
      setNewWishlistItem({ name: '', status: 'wanted', notes: '', priceRange: '', source: '' });
      setShowWishlistAddForm(false);
    }
  };

  const startEditing = (plant) => {
    setEditingId(plant.id);
    setEditData({ ...plant });
  };

  const saveEdit = () => {
    setPlants(plants.map(p => p.id === editingId ? { ...editData } : p));
    setEditingId(null);
    setEditData({});
  };

  const startEditingWishlist = (item) => {
    setEditingWishlistId(item.id);
    setEditWishlistData({ ...item });
  };

  const saveWishlistEdit = () => {
    setWishlist(wishlist.map(w => w.id === editingWishlistId ? { ...editWishlistData } : w));
    setEditingWishlistId(null);
    setEditWishlistData({});
  };

  const removePlant = (id) => {
    setPlants(plants.filter(p => p.id !== id));
  };

  const removeWishlistItem = (id) => {
    setWishlist(wishlist.filter(w => w.id !== id));
  };

  const moveToCollection = (wishlistItem) => {
    const newId = generateNextId();
    setPlants([...plants, {
      id: newId,
      name: wishlistItem.name,
      variegation: '',
      source: wishlistItem.source || '',
      category: 'fresh',
      location: '',
      rootStatus: 'lightly rooted',
      notes: wishlistItem.notes,
      sellable: 'Not Yet'
    }]);
    setWishlist(wishlist.filter(w => w.id !== wishlistItem.id));
  };

  const selectForCompare = (plant, slot) => {
    if (slot === 1) {
      setCompareSlot1(plant);
    } else {
      setCompareSlot2(plant);
    }
  };

  const clearCompare = () => {
    setCompareSlot1(null);
    setCompareSlot2(null);
  };

  // Export data as JSON
  const exportData = () => {
    const data = {
      plants,
      wishlist,
      exportDate: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nursery-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setShowDataMenu(false);
  };

  // Import data from JSON
  const importData = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target.result);
          if (data.plants) setPlants(data.plants);
          if (data.wishlist) setWishlist(data.wishlist);
          alert('Data imported successfully!');
        } catch (err) {
          alert('Error importing data. Please check the file format.');
        }
      };
      reader.readAsText(file);
    }
    setShowDataMenu(false);
  };

  // Clear all data
  const clearAllData = () => {
    if (window.confirm('Are you sure you want to clear ALL data? This cannot be undone.')) {
      localStorage.removeItem('nursery-plants');
      localStorage.removeItem('nursery-wishlist');
      setPlants(getInitialPlants());
      setWishlist(getInitialWishlist());
      setShowDataMenu(false);
    }
  };

  const motherCount = plants.filter(p => p.category === 'mother').length;
  const rehabCount = plants.filter(p => p.category === 'rehab').length;
  const totalPlants = plants.length;

  const CompareCard = ({ plant, slot, onClear }) => {
    if (!plant) {
      return (
        <div className="flex-1 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300 p-6 flex flex-col items-center justify-center min-h-64">
          <p className="text-gray-400 text-lg mb-2">Slot {slot}</p>
          <p className="text-gray-400 text-sm">Select a plant below</p>
        </div>
      );
    }

    const isWishlist = plant.type === 'wishlist';
    
    return (
      <div className="flex-1 bg-white rounded-xl shadow-lg p-4 min-h-64">
        <div className="flex justify-between items-start mb-3">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
            isWishlist 
              ? wishlistStatusConfig[plant.status]?.color || 'bg-gray-100' 
              : categoryConfig[plant.category]?.color || 'bg-gray-100'
          }`}>
            {isWishlist 
              ? `🎯 ${wishlistStatusConfig[plant.status]?.label}` 
              : `${categoryConfig[plant.category]?.icon} ${categoryConfig[plant.category]?.label}`
            }
          </span>
          <button 
            onClick={onClear}
            className="text-gray-400 hover:text-red-500 text-lg"
          >
            ✕
          </button>
        </div>
        
        <h3 className="font-bold text-xl text-gray-800 mb-4">{plant.name}</h3>
        
        <div className="space-y-3">
          <div className="flex justify-between py-2 border-b border-gray-100">
            <span className="text-gray-500 text-sm">ID</span>
            <span className="font-medium text-sm">{plant.id}</span>
          </div>
          
          {isWishlist ? (
            <>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-500 text-sm">Status</span>
                <span className="font-medium text-sm">{wishlistStatusConfig[plant.status]?.label || '—'}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-500 text-sm">Price Range</span>
                <span className="font-medium text-sm">{plant.priceRange || '—'}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-500 text-sm">Source</span>
                <span className="font-medium text-sm">{plant.source || '—'}</span>
              </div>
            </>
          ) : (
            <>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-500 text-sm">Variegation</span>
                <span className="font-medium text-sm text-right max-w-32">{plant.variegation || '—'}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-500 text-sm">Source</span>
                <span className="font-medium text-sm">{plant.source || '—'}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-500 text-sm">Location</span>
                <span className="font-medium text-sm">{plant.location || '—'}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-500 text-sm">Root Status</span>
                <span className={`font-medium text-sm ${rootStatusConfig[plant.rootStatus]?.color || ''}`}>
                  {rootStatusConfig[plant.rootStatus]?.label || '—'}
                </span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-500 text-sm">Sellable</span>
                <span className="font-medium text-sm">{plant.sellable || '—'}</span>
              </div>
            </>
          )}
          
          <div className="py-2">
            <span className="text-gray-500 text-sm block mb-1">Notes</span>
            <span className="text-sm italic text-gray-600">{plant.notes || '—'}</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-4 pb-20">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-6 relative">
          <h1 className="text-3xl font-bold text-emerald-900 mb-1">🌿 Brandon's Nursery</h1>
          <p className="text-emerald-700">
            {totalPlants} plants • {motherCount} mothers • {rehabCount} in rehab • {wishlist.length} on wishlist
          </p>
          
          {/* Data Menu Button */}
          <button
            onClick={() => setShowDataMenu(!showDataMenu)}
            className="absolute right-0 top-0 p-2 text-gray-500 hover:text-emerald-600"
          >
            ⚙️
          </button>
          
          {/* Data Menu Dropdown */}
          {showDataMenu && (
            <div className="absolute right-0 top-10 bg-white rounded-xl shadow-lg p-3 z-50 min-w-48">
              <button
                onClick={exportData}
                className="w-full text-left px-3 py-2 hover:bg-gray-100 rounded-lg text-sm"
              >
                📤 Export Backup
              </button>
              <label className="w-full text-left px-3 py-2 hover:bg-gray-100 rounded-lg text-sm cursor-pointer block">
                📥 Import Backup
                <input
                  type="file"
                  accept=".json"
                  onChange={importData}
                  className="hidden"
                />
              </label>
              <hr className="my-2" />
              <button
                onClick={clearAllData}
                className="w-full text-left px-3 py-2 hover:bg-red-50 rounded-lg text-sm text-red-500"
              >
                🗑️ Reset to Defaults
              </button>
            </div>
          )}
        </div>

        {/* Main Tabs */}
        <div className="flex gap-2 mb-4">
          <button
            onClick={() => { setActiveTab('collection'); setCategoryFilter('all'); }}
            className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all ${
              activeTab === 'collection'
                ? 'bg-emerald-600 text-white shadow-lg'
                : 'bg-white text-emerald-700 hover:bg-emerald-50'
            }`}
          >
            🏡 Collection
          </button>
          <button
            onClick={() => setActiveTab('wishlist')}
            className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all ${
              activeTab === 'wishlist'
                ? 'bg-emerald-600 text-white shadow-lg'
                : 'bg-white text-emerald-700 hover:bg-emerald-50'
            }`}
          >
            🎯 Wishlist
          </button>
          <button
            onClick={() => setActiveTab('compare')}
            className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all ${
              activeTab === 'compare'
                ? 'bg-emerald-600 text-white shadow-lg'
                : 'bg-white text-emerald-700 hover:bg-emerald-50'
            }`}
          >
            ⚖️ Compare
          </button>
        </div>

        {/* COMPARE TAB */}
        {activeTab === 'compare' && (
          <div>
            <div className="flex gap-4 mb-6">
              <CompareCard plant={compareSlot1} slot={1} onClear={() => setCompareSlot1(null)} />
              <CompareCard plant={compareSlot2} slot={2} onClear={() => setCompareSlot2(null)} />
            </div>

            {(compareSlot1 || compareSlot2) && (
              <button
                onClick={clearCompare}
                className="w-full mb-4 py-2 bg-white rounded-xl shadow text-red-500 font-medium hover:bg-red-50 transition-colors"
              >
                Clear Both Slots
              </button>
            )}

            <div className="bg-white rounded-xl shadow-lg p-4">
              <h3 className="font-semibold text-gray-800 mb-3">Select Plants to Compare</h3>
              
              <input
                type="text"
                value={compareSearch}
                onChange={(e) => setCompareSearch(e.target.value)}
                placeholder="Search all plants..."
                className="w-full px-4 py-2 border border-gray-200 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />

              <div className="max-h-96 overflow-y-auto space-y-2">
                {allPlantsForCompare.map((plant) => {
                  const isSelected = compareSlot1?.id === plant.id || compareSlot2?.id === plant.id;
                  const isWishlist = plant.type === 'wishlist';
                  
                  return (
                    <div
                      key={`${plant.type}-${plant.id}`}
                      className={`p-3 rounded-lg border-2 transition-all ${
                        isSelected 
                          ? 'border-emerald-500 bg-emerald-50' 
                          : 'border-gray-100 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                            isWishlist 
                              ? 'bg-blue-100 text-blue-700' 
                              : categoryConfig[plant.category]?.color || 'bg-gray-100'
                          }`}>
                            {isWishlist ? '🎯' : categoryConfig[plant.category]?.icon}
                          </span>
                          <span className="font-medium text-gray-800">{plant.name}</span>
                          <span className="text-xs text-gray-400">{plant.id}</span>
                        </div>
                        
                        <div className="flex gap-2">
                          <button
                            onClick={() => selectForCompare(plant, 1)}
                            disabled={compareSlot1?.id === plant.id}
                            className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                              compareSlot1?.id === plant.id
                                ? 'bg-emerald-200 text-emerald-700'
                                : 'bg-gray-100 text-gray-600 hover:bg-emerald-100 hover:text-emerald-700'
                            }`}
                          >
                            {compareSlot1?.id === plant.id ? '✓ 1' : '→ 1'}
                          </button>
                          <button
                            onClick={() => selectForCompare(plant, 2)}
                            disabled={compareSlot2?.id === plant.id}
                            className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                              compareSlot2?.id === plant.id
                                ? 'bg-emerald-200 text-emerald-700'
                                : 'bg-gray-100 text-gray-600 hover:bg-emerald-100 hover:text-emerald-700'
                            }`}
                          >
                            {compareSlot2?.id === plant.id ? '✓ 2' : '→ 2'}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {allPlantsForCompare.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <p>No plants match your search</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* COLLECTION TAB */}
        {activeTab === 'collection' && (
          <>
            <div className="bg-white rounded-xl shadow p-3 mb-4">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search plants..."
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              <button
                onClick={() => setCategoryFilter('all')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  categoryFilter === 'all'
                    ? 'bg-emerald-600 text-white shadow'
                    : 'bg-white text-emerald-700 hover:bg-emerald-50'
                }`}
              >
                All ({counts.all})
              </button>
              {Object.entries(categoryConfig).map(([key, config]) => (
                <button
                  key={key}
                  onClick={() => setCategoryFilter(key)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    categoryFilter === key
                      ? 'bg-emerald-600 text-white shadow'
                      : 'bg-white text-emerald-700 hover:bg-emerald-50'
                  }`}
                >
                  {config.icon} {config.label} ({counts[key]})
                </button>
              ))}
            </div>

            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="w-full mb-4 py-3 bg-white rounded-xl shadow text-emerald-600 font-medium hover:bg-emerald-50 transition-colors"
            >
              {showAddForm ? '✕ Cancel' : '+ Add New Plant'}
            </button>

            {showAddForm && (
              <div className="bg-white rounded-xl shadow-lg p-4 mb-4">
                <h3 className="font-semibold text-gray-800 mb-3">Add New Plant</h3>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={newPlant.id}
                    onChange={(e) => setNewPlant({...newPlant, id: e.target.value})}
                    placeholder="ID (auto if blank)"
                    className="px-3 py-2 border border-gray-200 rounded-lg text-sm"
                  />
                  <input
                    type="text"
                    value={newPlant.name}
                    onChange={(e) => setNewPlant({...newPlant, name: e.target.value})}
                    placeholder="Plant name *"
                    className="px-3 py-2 border border-gray-200 rounded-lg text-sm"
                  />
                  <input
                    type="text"
                    value={newPlant.variegation}
                    onChange={(e) => setNewPlant({...newPlant, variegation: e.target.value})}
                    placeholder="Variegation"
                    className="px-3 py-2 border border-gray-200 rounded-lg text-sm"
                  />
                  <input
                    type="text"
                    value={newPlant.source}
                    onChange={(e) => setNewPlant({...newPlant, source: e.target.value})}
                    placeholder="Source"
                    className="px-3 py-2 border border-gray-200 rounded-lg text-sm"
                  />
                  <select
                    value={newPlant.category}
                    onChange={(e) => setNewPlant({...newPlant, category: e.target.value})}
                    className="px-3 py-2 border border-gray-200 rounded-lg text-sm"
                  >
                    {Object.entries(categoryConfig).map(([key, config]) => (
                      <option key={key} value={key}>{config.icon} {config.label}</option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={newPlant.location}
                    onChange={(e) => setNewPlant({...newPlant, location: e.target.value})}
                    placeholder="Location"
                    className="px-3 py-2 border border-gray-200 rounded-lg text-sm"
                  />
                  <select
                    value={newPlant.rootStatus}
                    onChange={(e) => setNewPlant({...newPlant, rootStatus: e.target.value})}
                    className="px-3 py-2 border border-gray-200 rounded-lg text-sm"
                  >
                    <option value="">Root status...</option>
                    <option value="established">Established</option>
                    <option value="recovering">Recovering</option>
                    <option value="lightly rooted">Lightly Rooted</option>
                    <option value="sprouting">Sprouting</option>
                  </select>
                  <select
                    value={newPlant.sellable}
                    onChange={(e) => setNewPlant({...newPlant, sellable: e.target.value})}
                    className="px-3 py-2 border border-gray-200 rounded-lg text-sm"
                  >
                    <option value="Not Yet">Not Yet</option>
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                    <option value="Mother NFS">Mother NFS</option>
                  </select>
                  <textarea
                    value={newPlant.notes}
                    onChange={(e) => setNewPlant({...newPlant, notes: e.target.value})}
                    placeholder="Notes..."
                    className="col-span-2 px-3 py-2 border border-gray-200 rounded-lg text-sm"
                    rows={2}
                  />
                  <button
                    onClick={addPlant}
                    className="col-span-2 py-2 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700"
                  >
                    Add Plant
                  </button>
                </div>
              </div>
            )}

            <div className="space-y-3">
              {filteredPlants.map((plant) => (
                <div key={plant.id} className="bg-white rounded-xl shadow-md overflow-hidden">
                  {editingId === plant.id ? (
                    <div className="p-4">
                      <div className="grid grid-cols-2 gap-3">
                        <input
                          type="text"
                          value={editData.name}
                          onChange={(e) => setEditData({...editData, name: e.target.value})}
                          placeholder="Plant name"
                          className="col-span-2 px-3 py-2 border border-gray-200 rounded-lg font-semibold"
                        />
                        <input
                          type="text"
                          value={editData.variegation}
                          onChange={(e) => setEditData({...editData, variegation: e.target.value})}
                          placeholder="Variegation"
                          className="px-3 py-2 border border-gray-200 rounded-lg text-sm"
                        />
                        <input
                          type="text"
                          value={editData.source}
                          onChange={(e) => setEditData({...editData, source: e.target.value})}
                          placeholder="Source"
                          className="px-3 py-2 border border-gray-200 rounded-lg text-sm"
                        />
                        <select
                          value={editData.category}
                          onChange={(e) => setEditData({...editData, category: e.target.value})}
                          className="px-3 py-2 border border-gray-200 rounded-lg text-sm"
                        >
                          {Object.entries(categoryConfig).map(([key, config]) => (
                            <option key={key} value={key}>{config.label}</option>
                          ))}
                        </select>
                        <input
                          type="text"
                          value={editData.location}
                          onChange={(e) => setEditData({...editData, location: e.target.value})}
                          placeholder="Location"
                          className="px-3 py-2 border border-gray-200 rounded-lg text-sm"
                        />
                        <select
                          value={editData.rootStatus}
                          onChange={(e) => setEditData({...editData, rootStatus: e.target.value})}
                          className="px-3 py-2 border border-gray-200 rounded-lg text-sm"
                        >
                          <option value="">Root status...</option>
                          <option value="established">Established</option>
                          <option value="recovering">Recovering</option>
                          <option value="lightly rooted">Lightly Rooted</option>
                          <option value="sprouting">Sprouting</option>
                        </select>
                        <select
                          value={editData.sellable}
                          onChange={(e) => setEditData({...editData, sellable: e.target.value})}
                          className="px-3 py-2 border border-gray-200 rounded-lg text-sm"
                        >
                          <option value="Not Yet">Not Yet</option>
                          <option value="Yes">Yes</option>
                          <option value="No">No</option>
                          <option value="Mother NFS">Mother NFS</option>
                        </select>
                        <textarea
                          value={editData.notes}
                          onChange={(e) => setEditData({...editData, notes: e.target.value})}
                          placeholder="Notes..."
                          className="col-span-2 px-3 py-2 border border-gray-200 rounded-lg text-sm"
                          rows={2}
                        />
                        <button onClick={saveEdit} className="py-2 bg-emerald-600 text-white rounded-lg font-medium">Save</button>
                        <button onClick={() => setEditingId(null)} className="py-2 bg-gray-200 text-gray-700 rounded-lg font-medium">Cancel</button>
                      </div>
                    </div>
                  ) : (
                    <div className="p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 flex-wrap mb-1">
                            <span className="text-xs font-mono text-gray-400">{plant.id}</span>
                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${categoryConfig[plant.category]?.color}`}>
                              {categoryConfig[plant.category]?.icon} {categoryConfig[plant.category]?.label}
                            </span>
                            {plant.sellable === 'Mother NFS' && (
                              <span className="px-2 py-0.5 bg-amber-50 text-amber-700 rounded-full text-xs font-medium">NFS</span>
                            )}
                          </div>
                          <h3 className="font-semibold text-gray-800 text-lg">{plant.name}</h3>
                          {plant.variegation && (
                            <p className="text-sm text-emerald-600 mt-0.5">{plant.variegation}</p>
                          )}
                          <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-sm text-gray-500">
                            {plant.source && <span>🏷️ {plant.source}</span>}
                            {plant.location && <span>📍 {plant.location}</span>}
                            {plant.rootStatus && (
                              <span className={rootStatusConfig[plant.rootStatus]?.color || 'text-gray-500'}>
                                🌱 {rootStatusConfig[plant.rootStatus]?.label || plant.rootStatus}
                              </span>
                            )}
                          </div>
                          {plant.notes && (
                            <p className="text-sm text-gray-500 mt-2 italic">{plant.notes}</p>
                          )}
                        </div>
                      </div>
                      <div className="flex gap-2 mt-3 pt-3 border-t border-gray-100">
                        <button
                          onClick={() => startEditing(plant)}
                          className="px-3 py-1.5 text-sm text-emerald-600 hover:bg-emerald-50 rounded-lg"
                        >
                          ✏️ Edit
                        </button>
                        <button
                          onClick={() => { setCompareSlot1({ ...plant, type: 'collection' }); setActiveTab('compare'); }}
                          className="px-3 py-1.5 text-sm text-violet-600 hover:bg-violet-50 rounded-lg"
                        >
                          ⚖️ Compare
                        </button>
                        <button
                          onClick={() => removePlant(plant.id)}
                          className="px-3 py-1.5 text-sm text-red-500 hover:bg-red-50 rounded-lg ml-auto"
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {filteredPlants.length === 0 && (
              <div className="text-center py-12 text-gray-500 bg-white rounded-xl">
                <p className="text-4xl mb-2">🔍</p>
                <p>No plants found</p>
              </div>
            )}
          </>
        )}

        {/* WISHLIST TAB */}
        {activeTab === 'wishlist' && (
          <>
            <div className="bg-white rounded-xl shadow p-3 mb-4">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search wishlist..."
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <button
              onClick={() => setShowWishlistAddForm(!showWishlistAddForm)}
              className="w-full mb-4 py-3 bg-white rounded-xl shadow text-emerald-600 font-medium hover:bg-emerald-50 transition-colors"
            >
              {showWishlistAddForm ? '✕ Cancel' : '+ Add to Wishlist'}
            </button>

            {showWishlistAddForm && (
              <div className="bg-white rounded-xl shadow-lg p-4 mb-4">
                <h3 className="font-semibold text-gray-800 mb-3">Add to Wishlist</h3>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={newWishlistItem.name}
                    onChange={(e) => setNewWishlistItem({...newWishlistItem, name: e.target.value})}
                    placeholder="Plant name *"
                    className="col-span-2 px-3 py-2 border border-gray-200 rounded-lg text-sm"
                  />
                  <select
                    value={newWishlistItem.status}
                    onChange={(e) => setNewWishlistItem({...newWishlistItem, status: e.target.value})}
                    className="px-3 py-2 border border-gray-200 rounded-lg text-sm"
                  >
                    {Object.entries(wishlistStatusConfig).map(([key, config]) => (
                      <option key={key} value={key}>{config.icon} {config.label}</option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={newWishlistItem.priceRange}
                    onChange={(e) => setNewWishlistItem({...newWishlistItem, priceRange: e.target.value})}
                    placeholder="Price range"
                    className="px-3 py-2 border border-gray-200 rounded-lg text-sm"
                  />
                  <input
                    type="text"
                    value={newWishlistItem.source}
                    onChange={(e) => setNewWishlistItem({...newWishlistItem, source: e.target.value})}
                    placeholder="Potential source"
                    className="col-span-2 px-3 py-2 border border-gray-200 rounded-lg text-sm"
                  />
                  <textarea
                    value={newWishlistItem.notes}
                    onChange={(e) => setNewWishlistItem({...newWishlistItem, notes: e.target.value})}
                    placeholder="Notes..."
                    className="col-span-2 px-3 py-2 border border-gray-200 rounded-lg text-sm"
                    rows={2}
                  />
                  <button
                    onClick={addWishlistItem}
                    className="col-span-2 py-2 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700"
                  >
                    Add to Wishlist
                  </button>
                </div>
              </div>
            )}

            <div className="space-y-3">
              {filteredWishlist.map((item) => (
                <div key={item.id} className="bg-white rounded-xl shadow-md overflow-hidden">
                  {editingWishlistId === item.id ? (
                    <div className="p-4">
                      <div className="grid grid-cols-2 gap-3">
                        <input
                          type="text"
                          value={editWishlistData.name}
                          onChange={(e) => setEditWishlistData({...editWishlistData, name: e.target.value})}
                          placeholder="Plant name"
                          className="col-span-2 px-3 py-2 border border-gray-200 rounded-lg font-semibold"
                        />
                        <select
                          value={editWishlistData.status}
                          onChange={(e) => setEditWishlistData({...editWishlistData, status: e.target.value})}
                          className="px-3 py-2 border border-gray-200 rounded-lg text-sm"
                        >
                          {Object.entries(wishlistStatusConfig).map(([key, config]) => (
                            <option key={key} value={key}>{config.label}</option>
                          ))}
                        </select>
                        <input
                          type="text"
                          value={editWishlistData.priceRange || ''}
                          onChange={(e) => setEditWishlistData({...editWishlistData, priceRange: e.target.value})}
                          placeholder="Price range"
                          className="px-3 py-2 border border-gray-200 rounded-lg text-sm"
                        />
                        <input
                          type="text"
                          value={editWishlistData.source || ''}
                          onChange={(e) => setEditWishlistData({...editWishlistData, source: e.target.value})}
                          placeholder="Source"
                          className="col-span-2 px-3 py-2 border border-gray-200 rounded-lg text-sm"
                        />
                        <textarea
                          value={editWishlistData.notes || ''}
                          onChange={(e) => setEditWishlistData({...editWishlistData, notes: e.target.value})}
                          placeholder="Notes..."
                          className="col-span-2 px-3 py-2 border border-gray-200 rounded-lg text-sm"
                          rows={2}
                        />
                        <button onClick={saveWishlistEdit} className="py-2 bg-emerald-600 text-white rounded-lg font-medium">Save</button>
                        <button onClick={() => setEditingWishlistId(null)} className="py-2 bg-gray-200 text-gray-700 rounded-lg font-medium">Cancel</button>
                      </div>
                    </div>
                  ) : (
                    <div className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3 flex-1">
                          <span className="text-xl mt-0.5">{wishlistStatusConfig[item.status]?.icon}</span>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 flex-wrap mb-1">
                              <span className="text-xs font-mono text-gray-400">{item.id}</span>
                              <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${wishlistStatusConfig[item.status]?.color}`}>
                                {wishlistStatusConfig[item.status]?.label}
                              </span>
                            </div>
                            <h3 className="font-semibold text-gray-800 text-lg">{item.name}</h3>
                            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-sm text-gray-500">
                              {item.priceRange && <span>💰 {item.priceRange}</span>}
                              {item.source && <span>🏷️ {item.source}</span>}
                            </div>
                            {item.notes && (
                              <p className="text-sm text-gray-500 mt-2 italic">{item.notes}</p>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2 mt-3 pt-3 border-t border-gray-100">
                        <button
                          onClick={() => startEditingWishlist(item)}
                          className="px-3 py-1.5 text-sm text-emerald-600 hover:bg-emerald-50 rounded-lg"
                        >
                          ✏️ Edit
                        </button>
                        <button
                          onClick={() => { setCompareSlot1({ ...item, type: 'wishlist' }); setActiveTab('compare'); }}
                          className="px-3 py-1.5 text-sm text-violet-600 hover:bg-violet-50 rounded-lg"
                        >
                          ⚖️ Compare
                        </button>
                        <button
                          onClick={() => moveToCollection(item)}
                          className="px-3 py-1.5 text-sm text-sky-600 hover:bg-sky-50 rounded-lg"
                        >
                          🏡 Acquired
                        </button>
                        <button
                          onClick={() => removeWishlistItem(item.id)}
                          className="px-3 py-1.5 text-sm text-red-500 hover:bg-red-50 rounded-lg ml-auto"
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {filteredWishlist.length === 0 && (
                <div className="text-center py-12 text-gray-500 bg-white rounded-xl">
                  <p className="text-4xl mb-2">🎯</p>
                  <p>No wishlist items found</p>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default NurseryTracker;
