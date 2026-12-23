import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import {
  Home, Compass, ShoppingBasket, Sparkles, Heart, User, Settings, Search,
  Clock, ChefHat, Flame, Check, X, Plus, Minus, ArrowLeft, ArrowRight,
  Play, Pause, RotateCcw, Timer, Sun, Moon, Globe, Share2, Bookmark,
  Shuffle, Filter, AlertCircle, Utensils, BookOpen, Send, Trash2, Edit3,
  CheckCircle2, Info, ChevronDown, ChevronUp, FolderPlus, Layers, Package,
  SlidersHorizontal, Award, Leaf, Coffee, Soup, Cookie, SunMedium, RefreshCw,
  ExternalLink, Instagram, MessageCircle, Eye, Target, Building2
} from 'lucide-react';

// ============================================================================
// 1. BRAND LOGO & VISUAL IDENTITY (MISEVA — A NIGHTWING INC. PRODUCT)
// ============================================================================
const MisevaLogo = ({ variant = 'horizontal', theme = 'light', className = '' }) => {
  const isDark = theme === 'dark';
  const strokeColor = isDark ? '#F3F0E5' : '#17251E';
  const textColor = isDark ? 'text-[#F3F0E5]' : 'text-[#17251E]';
  const accentColor = '#A7B99A';
  const sparkleColor = '#C98560';

  const IconSVG = ({ size = 36 }) => (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="MISEVA logo icon">
      {/* Minimalist cooking bowl base integrated with geometric M */}
      <path
        d="M12 36C12 47.0457 20.9543 54 32 54C43.0457 54 52 47.0457 52 36"
        stroke={strokeColor}
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      {/* Geometric M rising inside/above the bowl */}
      <path
        d="M17 36V20L32 34L47 20V36"
        stroke={strokeColor}
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Sage accent rim line */}
      <path
        d="M10 36H54"
        stroke={accentColor}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Small creative AI discovery sparkle */}
      <path
        d="M32 7L34.2 12.8L40 15L34.2 17.2L32 23L29.8 17.2L24 15L29.8 12.8L32 7Z"
        fill={sparkleColor}
      />
    </svg>
  );

  if (variant === 'icon') {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        <IconSVG size={38} />
      </div>
    );
  }

  if (variant === 'stacked') {
    return (
      <div className={`inline-flex flex-col items-center gap-2 select-none ${className}`}>
        <IconSVG size={52} />
        <div className="flex flex-col items-center leading-none">
          <span className={`text-2xl font-bold tracking-[0.22em] ${textColor}`}>MISEVA</span>
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#A7B99A] mt-1">
            Culinary AI
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <IconSVG size={34} />
      <div className="flex flex-col leading-none">
        <span className={`text-xl font-bold tracking-[0.18em] ${textColor}`}>MISEVA</span>
      </div>
    </div>
  );
};

// Temporary replaceable placeholder for the official NIGHTWING INC. logo
// Replace the SVG inside this component with the approved official asset when available.
const NightwingLogoPlaceholder = ({ className = '' }) => (
  <div className={`inline-flex items-center gap-3 select-none ${className}`}>
    <div className="w-11 h-11 rounded-xl bg-[#132136] border border-[#C4CCD8]/30 flex items-center justify-center shadow-lg">
      <svg
        width="26"
        height="26"
        viewBox="0 0 64 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="NIGHTWING INC. temporary logo placeholder"
      >
        <path
          d="M32 6L36 16L58 10L48 24L52 34L38 28L32 36L26 28L12 34L16 24L6 10L28 16L32 6Z"
          stroke="#C4CCD8"
          strokeWidth="2.5"
          strokeLinejoin="round"
          fill="#C4CCD8"
          fillOpacity="0.12"
        />
      </svg>
    </div>
    <div className="flex flex-col leading-tight">
      <span className="text-base font-bold tracking-[0.22em] text-[#C4CCD8]">NIGHTWING INC.</span>
      <span className="text-[10px] uppercase tracking-[0.18em] text-[#C4CCD8]/60">
        Logo Placeholder
      </span>
    </div>
  </div>
);

// Official NIGHTWING INC. external links
const NIGHTWING_LINKS = {
  companyInstagram: 'https://www.instagram.com/night.wing.inc?knvt=ZDNlZDc0MzIxNw==',
  whatsappChannel: 'https://whatsapp.com/channel/0029Vb9OGR28V0thbo4D5H2d',
  founderInstagram: 'https://www.instagram.com/bd2k_q?gwpx=Z3hocTN5eWo4MG01&utm_source=qr',
};

// ============================================================================
// 2. TRANSLATIONS (FULL ENGLISH & ARABIC RTL)
// ============================================================================
const I18N = {
  en: {
    brand: 'MISEVA',
    tagline: 'Your Kitchen. Your Possibilities.',
    slogan: 'You Have the Ingredients. We Have the Ideas.',
    parent: 'A NIGHTWING INC. PRODUCT',
    nav: {
      home: 'Home',
      discover: 'Discover',
      ingredients: 'My Ingredients',
      aiChef: 'AI Chef',
      favorites: 'Favorites',
      kitchen: 'My Kitchen',
      profile: 'Profile',
      categories: 'Categories',
      about: 'About Us',
    },
    hero: {
      eyebrow: 'AI Culinary Assistant & Smart Recipe Platform',
      headline: "WHAT'S IN YOUR KITCHEN TODAY?",
      subtitle: 'Discover delicious possibilities with the ingredients you already have. Let MISEVA help you find your next favorite meal.',
      primaryCta: 'Find My Recipes',
      secondaryCta: 'Ask AI Chef',
    },
    sections: {
      featured: 'Featured Recipes',
      byCategory: 'Discover by Category',
      cookWithWhat: 'Cook With What You Have',
      beginnerFriendly: 'Beginner-Friendly Recipes',
      popular: 'Popular This Week',
      meetAi: 'Meet Your AI Chef',
      surpriseMe: 'Random Recipe Discovery',
      features: 'Crafted for Modern Home Cooking',
      viewAll: 'View All',
      startMatching: 'Match My Ingredients',
      openAiChef: 'Chat with AI Chef',
      surpriseBtn: 'Surprise Me!',
    },
    categories: {
      all: 'All Categories',
      'Main Courses': 'Main Courses',
      Snacks: 'Snacks',
      Desserts: 'Desserts',
      Drinks: 'Drinks',
      Breakfast: 'Breakfast',
      Soups: 'Soups',
    },
    difficulty: {
      all: 'All Levels',
      Easy: 'Easy',
      Medium: 'Medium',
      Hard: 'Hard',
    },
    labels: {
      searchRecipes: 'Search recipes, ingredients, or cuisines...',
      prep: 'Prep',
      cook: 'Cook',
      total: 'Total',
      servings: 'Servings',
      min: 'min',
      calories: 'Calories',
      protein: 'Protein',
      carbs: 'Carbs',
      fat: 'Fat',
      fiber: 'Fiber',
      perServing: 'Per Serving',
      fullRecipe: 'Full Recipe',
      estimatedNotice: 'Estimated nutritional values based on standard ingredient quantities. Actual values may vary.',
      ingredients: 'Ingredients',
      instructions: 'Instructions',
      essential: 'Essential',
      optional: 'Optional',
      missing: 'Missing',
      haveIt: 'In Your Kitchen',
      startCooking: 'Start Cooking',
      addToFav: 'Save Recipe',
      saved: 'Saved',
      askAi: 'Ask AI Chef',
      share: 'Share',
      beginnerMode: 'Beginner Mode',
      substitutions: 'Smart Substitutions',
      similar: 'Similar Recipes',
      healthBenefits: 'Health & Nutritional Benefits',
      match100: '100% Match',
      highMatch: 'High Match',
      partialMatch: 'Partial Match',
      findRecipes: 'Find Recipes',
      clearAll: 'Clear All',
      excludeLabel: 'Exclude Ingredients',
      addCustom: 'Add Custom Ingredient',
      saveInventory: 'Saved to Kitchen',
      noResults: 'No recipes match your current filters.',
      resetFilters: 'Reset Filters',
      timers: 'Cooking Timers',
      prevStep: 'Previous Step',
      nextStep: 'Next Step',
      finishCooking: 'Finish Cooking',
      step: 'Step',
      of: 'of',
      collections: 'Collections',
      addItem: 'Add Ingredient',
      expires: 'Expires',
      useSoon: 'Use Soon',
      edit: 'Edit',
      delete: 'Delete',
      save: 'Save',
      language: 'Language',
      theme: 'Theme',
      lightMode: 'Light Mode',
      darkMode: 'Dark Mode',
      about: 'About',
      contact: 'Contact',
      privacy: 'Privacy',
      terms: 'Terms',
    },
    about: {
      badge: 'BEHIND MISEVA',
      mainHeading: 'CREATED WITH PURPOSE. BUILT WITH CREATIVITY.',
      intro:
        'MISEVA is a smart culinary platform designed to make cooking more accessible, enjoyable, and creative. By combining intelligent technology with a structured recipe experience, we help people discover what they can create with the ingredients they already have.',
      companyHeading: 'THE COMPANY BEHIND THE EXPERIENCE',
      companyText:
        'MISEVA is developed under NIGHTWING INC., an independent creative and technology company focused on building innovative digital experiences and original products. We believe that technology should make everyday experiences better, simpler, and more meaningful. Through creativity, development, and innovation, NIGHTWING INC. continues to explore new possibilities in the digital world.',
      visionHeading: 'OUR VISION',
      visionText:
        'To create digital experiences that combine creativity, accessibility, and technology, helping people discover new possibilities in their everyday lives.',
      missionHeading: 'OUR MISSION',
      missionText:
        'To transform simple ideas into useful digital products through thoughtful design, innovative technology, and user-focused experiences.',
      productsHeading: 'OUR PRODUCTS',
      productDesc:
        'An intelligent cooking and recipe discovery platform that helps users turn available ingredients into delicious possibilities.',
      exploreBtn: 'Explore MISEVA',
      founderHeading: 'THE PEOPLE BEHIND THE VISION',
      founderRole: 'Founder & CEO',
      founderPlaceholderName: '[Founder Name Placeholder]',
      founderPlaceholderBio:
        'Editable founder profile placeholder. Add the official biography and approved portrait here when ready.',
      followFounder: 'Follow Founder',
      connectHeading: 'CONNECT WITH NIGHTWING INC.',
      officialIg: 'Official Instagram',
      officialWa: 'Official WhatsApp Channel',
      founderIg: 'Founder Instagram',
      placeholderNotice:
        'Temporary logo placeholder — replace with the official approved NIGHTWING INC. logo asset.',
      copyright: '© 2026 NIGHTWING INC. All Rights Reserved.',
      footerNav: 'Navigation',
      footerCompany: 'Company',
      discoverRecipes: 'Discover Recipes',
      nightwingLink: 'NIGHTWING INC.',
      founderLink: 'Founder',
      whatsappLink: 'WhatsApp Channel',
    },
  },
  ar: {
    brand: 'MISEVA',
    tagline: 'مطبخك. إمكانياتك.',
    slogan: 'لديك المكونات. لدينا الأفكار.',
    parent: 'أحد منتجات NIGHTWING INC.',
    nav: {
      home: 'الرئيسية',
      discover: 'استكشف',
      ingredients: 'مكوناتي',
      aiChef: 'الشيف الذكي',
      favorites: 'المفضلة',
      kitchen: 'مطبخي',
      profile: 'حسابي',
      categories: 'التصنيفات',
      about: 'من نحن',
    },
    hero: {
      eyebrow: 'مساعد الطبخ بالذكاء الاصطناعي ومنصة الوصفات الذكية',
      headline: 'ماذا يوجد في مطبخك اليوم؟',
      subtitle: 'اكتشف أشهى الإمكانيات بالمكونات المتوفرة لديك بالفعل. دع MISEVA يساعدك في اختيار وجبتك المفضلة القادمة.',
      primaryCta: 'ابحث عن وصفاتي',
      secondaryCta: 'اسأل الشيف الذكي',
    },
    sections: {
      featured: 'وصفات مميزة',
      byCategory: 'استكشف حسب التصنيف',
      cookWithWhat: 'اطبخ بما لديك',
      beginnerFriendly: 'وصفات مناسبة للمبتدئين',
      popular: 'الأكثر رواجاً هذا الأسبوع',
      meetAi: 'تعرّف على الشيف الذكي',
      surpriseMe: 'اكتشاف وصفة عشوائية',
      features: 'مصمم لتجربة طبخ منزلية عصرية',
      viewAll: 'عرض الكل',
      startMatching: 'طابق مكوناتي',
      openAiChef: 'تحدث مع الشيف الذكي',
      surpriseBtn: 'فاجئني!',
    },
    categories: {
      all: 'جميع التصنيفات',
      'Main Courses': 'الأطباق الرئيسية',
      Snacks: 'الوجبات الخفيفة',
      Desserts: 'الحلويات',
      Drinks: 'المشروبات',
      Breakfast: 'الفطور',
      Soups: 'الشوربات',
    },
    difficulty: {
      all: 'جميع المستويات',
      Easy: 'سهل',
      Medium: 'متوسط',
      Hard: 'متقدم',
    },
    labels: {
      searchRecipes: 'ابحث عن وصفة أو مكون أو مطبخ...',
      prep: 'التحضير',
      cook: 'الطهي',
      total: 'الإجمالي',
      servings: 'الحصص',
      min: 'دقيقة',
      calories: 'سعرة',
      protein: 'بروتين',
      carbs: 'كربوهيدرات',
      fat: 'دهون',
      fiber: 'ألياف',
      perServing: 'لكل حصة',
      fullRecipe: 'الوصفة كاملة',
      estimatedNotice: 'القيم الغذائية تقديرية بناءً على الكميات القياسية للمكونات وقد تختلف قليلاً.',
      ingredients: 'المكونات',
      instructions: 'خطوات التحضير',
      essential: 'أساسي',
      optional: 'اختياري',
      missing: 'ناقص',
      haveIt: 'متوفر لديك',
      startCooking: 'ابدأ الطبخ',
      addToFav: 'حفظ الوصفة',
      saved: 'محفوظة',
      askAi: 'اسأل الشيف',
      share: 'مشاركة',
      beginnerMode: 'وضع المبتدئين',
      substitutions: 'البدائل الذكية',
      similar: 'وصفات مشابهة',
      healthBenefits: 'الفوائد الصحية والغذائية',
      match100: 'تطابق 100%',
      highMatch: 'تطابق عالٍ',
      partialMatch: 'تطابق جزئي',
      findRecipes: 'اكتشف الوصفات',
      clearAll: 'مسح الكل',
      excludeLabel: 'استبعاد مكونات',
      addCustom: 'إضافة مكون مخصص',
      saveInventory: 'تم الحفظ في مطبخك',
      noResults: 'لا توجد وصفات تطابق خيارات البحث الحالية.',
      resetFilters: 'إعادة ضبط الفلاتر',
      timers: 'مؤقتات الطبخ',
      prevStep: 'الخطوة السابقة',
      nextStep: 'الخطوة التالية',
      finishCooking: 'إنهاء الطبخ',
      step: 'خطوة',
      of: 'من',
      collections: 'المجموعات',
      addItem: 'إضافة مكون',
      expires: 'ينتهي في',
      useSoon: 'يُنصح باستخدامه قريباً',
      edit: 'تعديل',
      delete: 'حذف',
      save: 'حفظ',
      language: 'اللغة',
      theme: 'المظهر',
      lightMode: 'الوضع الفاتح',
      darkMode: 'الوضع الداكن',
      about: 'عن المنصة',
      contact: 'تواصل معنا',
      privacy: 'الخصوصية',
      terms: 'الشروط',
    },
    about: {
      badge: 'خلف MISEVA',
      mainHeading: 'صُممت بهدف. بُنيت بإبداع.',
      intro:
        'MISEVA هي منصة طبخ ذكية صُممت لجعل الطبخ أكثر سهولة ومتعة وإبداعاً. من خلال دمج التقنية الذكية مع تجربة وصفات منظمة، نساعد الناس على اكتشاف ما يمكنهم تحضيره بالمكونات المتوفرة لديهم بالفعل.',
      companyHeading: 'الشركة خلف هذه التجربة',
      companyText:
        'تم تطوير MISEVA تحت مظلة NIGHTWING INC.، وهي شركة مستقلة للإبداع والتقنية تركز على بناء تجارب رقمية مبتكرة ومنتجات أصلية. نؤمن بأن التقنية يجب أن تجعل التجارب اليومية أفضل وأبسط وأكثر معنى. من خلال الإبداع والتطوير والابتكار، تواصل NIGHTWING INC. استكشاف إمكانيات جديدة في العالم الرقمي.',
      visionHeading: 'رؤيتنا',
      visionText:
        'ابتكار تجارب رقمية تجمع بين الإبداع وسهولة الوصول والتقنية، لمساعدة الناس على اكتشاف إمكانيات جديدة في حياتهم اليومية.',
      missionHeading: 'رسالتنا',
      missionText:
        'تحويل الأفكار البسيطة إلى منتجات رقمية مفيدة من خلال التصميم المدروس والتقنية المبتكرة والتجارب التي تركز على المستخدم.',
      productsHeading: 'منتجاتنا',
      productDesc:
        'منصة ذكية للطبخ واكتشاف الوصفات تساعد المستخدمين على تحويل المكونات المتوفرة إلى إمكانيات شهية.',
      exploreBtn: 'استكشف MISEVA',
      founderHeading: 'الأشخاص خلف الرؤية',
      founderRole: 'المؤسس والرئيس التنفيذي',
      founderPlaceholderName: '[مساحة مخصصة لاسم المؤسس]',
      founderPlaceholderBio:
        'مساحة قابلة للتعديل لنبذة المؤسس. يمكن إضافة السيرة الذاتية الرسمية والصورة المعتمدة هنا لاحقاً.',
      followFounder: 'تابع المؤسس',
      connectHeading: 'تواصل مع NIGHTWING INC.',
      officialIg: 'إنستغرام الرسمي',
      officialWa: 'قناة واتساب الرسمية',
      founderIg: 'إنستغرام المؤسس',
      placeholderNotice:
        'عنصر نائب مؤقت للشعار — يُستبدل بالشعار الرسمي المعتمد لشركة NIGHTWING INC. عند توفره.',
      copyright: '© 2026 NIGHTWING INC. جميع الحقوق محفوظة.',
      footerNav: 'التنقل',
      footerCompany: 'الشركة',
      discoverRecipes: 'استكشف الوصفات',
      nightwingLink: 'NIGHTWING INC.',
      founderLink: 'المؤسس',
      whatsappLink: 'قناة واتساب',
    },
  },
};

// ============================================================================
// 3. INGREDIENT CATALOG (15 CATEGORIES) & SMART SUBSTITUTIONS
// ============================================================================
const INGREDIENT_CATEGORIES = [
  'Vegetables', 'Fruits', 'Meat', 'Chicken', 'Seafood', 'Dairy', 'Eggs',
  'Grains', 'Pasta', 'Rice', 'Legumes', 'Spices', 'Sauces', 'Baking Ingredients', 'Other'
];

const INGREDIENT_CATALOG = {
  Vegetables: ['Tomato', 'Onion', 'Garlic', 'Spinach', 'Bell Pepper', 'Cucumber', 'Avocado', 'Carrot', 'Broccoli', 'Mushrooms', 'Potato', 'Zucchini', 'Fresh Basil', 'Parsley', 'Mint'],
  Fruits: ['Lemon', 'Lime', 'Banana', 'Berries', 'Apple', 'Orange', 'Mango', 'Dates'],
  Meat: ['Ground Beef', 'Beef Steak', 'Lamb'],
  Chicken: ['Chicken Breast', 'Chicken Thighs'],
  Seafood: ['Salmon', 'Shrimp', 'Tuna'],
  Dairy: ['Butter', 'Milk', 'Heavy Cream', 'Greek Yogurt', 'Parmesan', 'Feta Cheese', 'Mozzarella', 'Cream Cheese'],
  Eggs: ['Eggs'],
  Grains: ['Oats', 'Quinoa', 'Bread', 'Sourdough Bread', 'Tortilla'],
  Pasta: ['Spaghetti', 'Penne', 'Fettuccine'],
  Rice: ['Basmati Rice', 'Arborio Rice', 'Jasmine Rice'],
  Legumes: ['Chickpeas', 'Lentils', 'Black Beans'],
  Spices: ['Salt', 'Black Pepper', 'Cumin', 'Paprika', 'Cinnamon', 'Turmeric', 'Oregano', 'Chili Flakes', 'Cardamom', 'Vanilla Extract'],
  Sauces: ['Olive Oil', 'Soy Sauce', 'Tomato Paste', 'Honey', 'Maple Syrup', 'Tahini', 'Pesto', 'Balsamic Vinegar'],
  'Baking Ingredients': ['Flour', 'Sugar', 'Brown Sugar', 'Baking Powder', 'Cocoa Powder', 'Dark Chocolate'],
  Other: ['Vegetable Broth', 'Chicken Broth', 'Coconut Milk', 'Walnuts', 'Almonds', 'Pine Nuts', 'Coffee', 'Green Tea'],
};

const SUBSTITUTIONS = {
  Butter: [
    { alt: 'Olive Oil', ratio: '3/4 tbsp per 1 tbsp butter', taste: 'Slightly fruity, savory', texture: 'Lighter, less rich mouthfeel', adjustment: 'Best for sautéing and savory sauces; reduce slightly in baking.', nutrition: 'Higher healthy monounsaturated fats, less saturated fat.' },
    { alt: 'Greek Yogurt', ratio: '1/2 cup per 1 cup butter', taste: 'Mildly tangy', texture: 'Moist, tender crumb', adjustment: 'Ideal for muffins, cakes, and pancakes. Not suitable for frying.', nutrition: 'Significantly lower calories and fat, higher protein.' },
    { alt: 'Coconut Oil', ratio: '1:1', taste: 'Subtle sweet coconut aroma', texture: 'Very similar firmness', adjustment: 'Great for baking and roasting. Use refined for neutral flavor.', nutrition: 'Dairy-free, plant-based fats.' },
  ],
  'Heavy Cream': [
    { alt: 'Coconut Milk (Full-fat)', ratio: '1:1', taste: 'Rich, lightly sweet', texture: 'Thick and velvety', adjustment: 'Excellent for curries, soups, and creamy sauces.', nutrition: 'Dairy-free and vegan.' },
    { alt: 'Milk + Butter', ratio: '3/4 cup milk + 1/4 cup melted butter', taste: 'Classic creamy dairy', texture: 'Slightly thinner', adjustment: 'Good for pastas and soups, will not whip.', nutrition: 'Similar calories to light cream.' },
  ],
  Milk: [
    { alt: 'Oat Milk or Almond Milk', ratio: '1:1', taste: 'Neutral to lightly nutty', texture: 'Slightly lighter', adjustment: 'Works in smoothies, baking, and coffee.', nutrition: 'Usually lower in calories and dairy-free.' },
  ],
  Eggs: [
    { alt: 'Mashed Banana', ratio: '1/4 cup per egg', taste: 'Sweet banana note', texture: 'Dense and moist', adjustment: 'Best in pancakes, muffins, and brownies.', nutrition: 'Adds potassium and natural sweetness.' },
    { alt: 'Greek Yogurt', ratio: '1/4 cup per egg', taste: 'Neutral/tangy', texture: 'Tender and soft', adjustment: 'Works well in quick breads and cakes.', nutrition: 'Adds protein.' },
  ],
  'Chicken Breast': [
    { alt: 'Salmon or Firm Tofu', ratio: '1:1 weight', taste: 'Savory/distinct', texture: 'Flaky (fish) or tender (tofu)', adjustment: 'Adjust cooking time—salmon and tofu cook faster.', nutrition: 'Salmon adds Omega-3s; tofu is plant-based.' },
    { alt: 'Chickpeas', ratio: '1 cup per chicken breast', taste: 'Nutty and earthy', texture: 'Hearty bite', adjustment: 'Great for bowls, curries, and stews.', nutrition: 'High fiber and plant protein.' },
  ],
  'Olive Oil': [
    { alt: 'Butter or Avocado Oil', ratio: '1:1', taste: 'Richer (butter) or neutral (avocado)', texture: 'Identical for cooking', adjustment: 'Avocado oil has a higher smoke point for searing.', nutrition: 'Avocado oil has similar heart-healthy fats.' },
  ],
  Honey: [
    { alt: 'Maple Syrup', ratio: '1:1', taste: 'Caramelized, woody sweetness', texture: 'Slightly thinner', adjustment: 'Works directly in drinks, dressings, and baking.', nutrition: 'Vegan-friendly with antioxidants.' },
  ],
};

// ============================================================================
// 4. SEEDED RECIPE DATABASE (16 COMPLETE, RICH, REAL RECIPES)
// ============================================================================
const RECIPES = [
  {
    id: 'lemon-herb-salmon',
    name: 'Lemon Herb Pan-Seared Salmon',
    category: 'Main Courses',
    difficulty: 'Easy',
    prepTime: 10,
    cookTime: 12,
    servings: 2,
    dietary: ['High-Protein', 'Gluten-Free', 'Keto'],
    beginnerFriendly: true,
    featured: true,
    popular: true,
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=1200&q=80',
    description: 'Crispy-skinned salmon fillets seared in olive oil and butter with fresh garlic, bright lemon juice, and aromatic garden herbs.',
    healthBenefits: 'Rich in heart-healthy omega-3 fatty acids, high-quality lean protein, and vitamin D to support brain and immune health.',
    nutrition: { calories: 420, protein: 34, carbs: 4, fat: 30, fiber: 1 },
    ingredients: [
      { name: 'Salmon', amount: 2, unit: 'fillets', essential: true },
      { name: 'Olive Oil', amount: 1.5, unit: 'tbsp', essential: true },
      { name: 'Butter', amount: 1, unit: 'tbsp', essential: true },
      { name: 'Garlic', amount: 3, unit: 'cloves', essential: true },
      { name: 'Lemon', amount: 1, unit: 'whole', essential: true },
      { name: 'Salt', amount: 1, unit: 'tsp', essential: true },
      { name: 'Black Pepper', amount: 0.5, unit: 'tsp', essential: false },
      { name: 'Parsley', amount: 2, unit: 'tbsp', essential: false },
    ],
    steps: [
      { text: 'Pat the salmon fillets completely dry with a paper towel and season generously with salt and black pepper.', timerSec: 0, refs: ['Salmon', 'Salt', 'Black Pepper'], beginnerTip: 'Dry fish sears and gets crispy instead of steaming in the pan.' },
      { text: 'Heat olive oil in a skillet over medium-high heat until shimmering. Place salmon skin-side down and press gently for 10 seconds.', timerSec: 240, refs: ['Olive Oil', 'Salmon'], beginnerTip: 'Equipment: A heavy non-stick or stainless steel skillet. You will know the pan is hot when the oil flows easily.' },
      { text: 'Add butter, minced garlic, and fresh lemon slices to the pan. Spoon the foaming herb butter over the salmon as it cooks.', timerSec: 180, refs: ['Butter', 'Garlic', 'Lemon'], beginnerTip: 'Basting means tilting the pan and spooning melted butter over the fish to keep it juicy.' },
      { text: 'Flip carefully and cook until the center is opaque and flakes easily with a fork (internal temp 63°C / 145°F). Garnish with parsley.', timerSec: 120, refs: ['Parsley'], beginnerTip: 'Salmon is done when it changes from translucent dark pink to lighter opaque pink.' },
    ],
  },
  {
    id: 'creamy-tuscan-chicken',
    name: 'Creamy Tuscan Garlic Chicken',
    category: 'Main Courses',
    difficulty: 'Medium',
    prepTime: 12,
    cookTime: 22,
    servings: 4,
    dietary: ['High-Protein', 'Gluten-Free'],
    beginnerFriendly: false,
    featured: true,
    popular: true,
    image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=1200&q=80',
    description: 'Golden seared chicken breasts nestled in a velvety garlic parmesan cream sauce with wilted baby spinach and sweet tomatoes.',
    healthBenefits: 'Delivers substantial protein for muscle recovery alongside vitamin A, iron, and antioxidants from spinach and tomatoes.',
    nutrition: { calories: 485, protein: 42, carbs: 8, fat: 32, fiber: 2 },
    ingredients: [
      { name: 'Chicken Breast', amount: 4, unit: 'pieces', essential: true },
      { name: 'Heavy Cream', amount: 1, unit: 'cup', essential: true },
      { name: 'Spinach', amount: 2, unit: 'cups', essential: true },
      { name: 'Tomato', amount: 2, unit: 'medium', essential: true },
      { name: 'Garlic', amount: 4, unit: 'cloves', essential: true },
      { name: 'Parmesan', amount: 0.5, unit: 'cup', essential: true },
      { name: 'Olive Oil', amount: 2, unit: 'tbsp', essential: true },
      { name: 'Oregano', amount: 1, unit: 'tsp', essential: false },
      { name: 'Salt', amount: 1, unit: 'tsp', essential: true },
    ],
    steps: [
      { text: 'Season chicken breasts with salt and oregano. Sear in hot olive oil until golden brown on both sides and cooked through. Transfer to a plate.', timerSec: 480, refs: ['Chicken Breast', 'Olive Oil', 'Oregano', 'Salt'], beginnerTip: 'Chicken is safely cooked when juices run clear and internal temp reaches 74°C (165°F).' },
      { text: 'In the same skillet, sauté minced garlic for 45 seconds until fragrant, then add chopped tomatoes and cook until softened.', timerSec: 180, refs: ['Garlic', 'Tomato'], beginnerTip: 'Sauté means cooking quickly in a small amount of fat over medium heat while stirring.' },
      { text: 'Pour in heavy cream and stir in grated parmesan. Simmer gently until the sauce thickens enough to coat the back of a spoon.', timerSec: 240, refs: ['Heavy Cream', 'Parmesan'], beginnerTip: 'Keep the heat low so the cream simmers gently rather than boiling hard.' },
      { text: 'Fold in fresh spinach until wilted, then return the chicken to the skillet and warm through for 2 minutes before serving.', timerSec: 120, refs: ['Spinach', 'Chicken Breast'], beginnerTip: 'Spinach shrinks quickly—just stir gently until dark green and tender.' },
    ],
  },
  {
    id: 'avocado-sourdough-toast',
    name: 'Herb Poached Egg Avocado Toast',
    category: 'Breakfast',
    difficulty: 'Easy',
    prepTime: 8,
    cookTime: 5,
    servings: 2,
    dietary: ['Vegetarian'],
    beginnerFriendly: true,
    featured: true,
    popular: true,
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1200&q=80',
    description: 'Crusty toasted sourdough topped with lemon-mashed avocado, a perfectly soft egg, chili flakes, and flaky sea salt.',
    healthBenefits: 'Balanced blend of heart-healthy fats, complex carbohydrates, dietary fiber, and complete protein to fuel your morning.',
    nutrition: { calories: 340, protein: 12, carbs: 28, fat: 21, fiber: 7 },
    ingredients: [
      { name: 'Sourdough Bread', amount: 2, unit: 'slices', essential: true },
      { name: 'Avocado', amount: 1, unit: 'ripe', essential: true },
      { name: 'Eggs', amount: 2, unit: 'large', essential: true },
      { name: 'Lemon', amount: 0.5, unit: 'whole', essential: false },
      { name: 'Chili Flakes', amount: 0.25, unit: 'tsp', essential: false },
      { name: 'Salt', amount: 0.5, unit: 'tsp', essential: true },
    ],
    steps: [
      { text: 'Toast the sourdough slices until deeply golden and crisp around the edges.', timerSec: 150, refs: ['Sourdough Bread'], beginnerTip: 'Sturdy bread holds the avocado without turning soggy.' },
      { text: 'Mash the avocado in a small bowl with a squeeze of fresh lemon juice and a pinch of salt.', timerSec: 0, refs: ['Avocado', 'Lemon', 'Salt'], beginnerTip: 'Lemon adds brightness and prevents the avocado from browning.' },
      { text: 'Simmer or fry the eggs to your liking until whites are fully set and yolks remain silky.', timerSec: 210, refs: ['Eggs'], beginnerTip: 'For fried eggs, cook over medium-low heat so the edges stay tender.' },
      { text: 'Spread avocado thickly over toast, top with eggs, and finish with chili flakes.', timerSec: 0, refs: ['Chili Flakes'], beginnerTip: 'Serve immediately while the toast is warm and crisp.' },
    ],
  },
  {
    id: 'golden-fluffy-pancakes',
    name: 'Golden Vanilla Buttermilk Pancakes',
    category: 'Breakfast',
    difficulty: 'Easy',
    prepTime: 10,
    cookTime: 12,
    servings: 3,
    dietary: ['Vegetarian'],
    beginnerFriendly: true,
    featured: false,
    popular: true,
    image: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=1200&q=80',
    description: 'Tall, cloud-soft breakfast pancakes scented with vanilla and served warm with melted butter and maple syrup.',
    healthBenefits: 'Provides quick morning energy and calcium from milk and eggs; pair with fresh berries for extra fiber.',
    nutrition: { calories: 380, protein: 9, carbs: 58, fat: 12, fiber: 2 },
    ingredients: [
      { name: 'Flour', amount: 1.5, unit: 'cups', essential: true },
      { name: 'Milk', amount: 1.25, unit: 'cups', essential: true },
      { name: 'Eggs', amount: 1, unit: 'large', essential: true },
      { name: 'Butter', amount: 2, unit: 'tbsp', essential: true },
      { name: 'Sugar', amount: 2, unit: 'tbsp', essential: true },
      { name: 'Baking Powder', amount: 2, unit: 'tsp', essential: true },
      { name: 'Vanilla Extract', amount: 1, unit: 'tsp', essential: false },
      { name: 'Maple Syrup', amount: 3, unit: 'tbsp', essential: false },
    ],
    steps: [
      { text: 'Whisk flour, sugar, and baking powder together in a large mixing bowl.', timerSec: 0, refs: ['Flour', 'Sugar', 'Baking Powder'], beginnerTip: 'Whisking dry ingredients first distributes baking powder evenly so pancakes rise uniformly.' },
      { text: 'In another bowl, whisk milk, egg, melted butter, and vanilla. Pour into dry ingredients and gently fold until just combined.', timerSec: 0, refs: ['Milk', 'Eggs', 'Butter', 'Vanilla Extract'], beginnerTip: 'Do not overmix! A few small lumps make the fluffiest pancakes.' },
      { text: 'Heat a lightly greased skillet over medium heat. Pour 1/4 cup batter per pancake. Flip once bubbles form on top.', timerSec: 150, refs: [], beginnerTip: 'Wait until the edges look slightly dry and bubbles pop on the surface before flipping.' },
      { text: 'Cook the second side until golden brown and serve warm with maple syrup.', timerSec: 90, refs: ['Maple Syrup'], beginnerTip: 'Keep finished pancakes warm in a low oven while cooking the rest.' },
    ],
  },
  {
    id: 'roasted-tomato-basil-soup',
    name: 'Velvety Roasted Tomato Basil Soup',
    category: 'Soups',
    difficulty: 'Easy',
    prepTime: 10,
    cookTime: 30,
    servings: 4,
    dietary: ['Vegetarian', 'Gluten-Free'],
    beginnerFriendly: true,
    featured: true,
    popular: false,
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=1200&q=80',
    description: 'Deeply comforting oven-roasted tomato soup blended silky smooth with caramelized garlic, fresh basil, and rich olive oil.',
    healthBenefits: 'Packed with lycopene, vitamin C, and hydrating vegetable broth for a light yet deeply nourishing meal.',
    nutrition: { calories: 210, protein: 5, carbs: 24, fat: 11, fiber: 4 },
    ingredients: [
      { name: 'Tomato', amount: 6, unit: 'large', essential: true },
      { name: 'Onion', amount: 1, unit: 'medium', essential: true },
      { name: 'Garlic', amount: 4, unit: 'cloves', essential: true },
      { name: 'Olive Oil', amount: 3, unit: 'tbsp', essential: true },
      { name: 'Vegetable Broth', amount: 2, unit: 'cups', essential: true },
      { name: 'Fresh Basil', amount: 0.5, unit: 'cup', essential: false },
      { name: 'Salt', amount: 1, unit: 'tsp', essential: true },
    ],
    steps: [
      { text: 'Halve tomatoes and quarter the onion. Toss with olive oil, whole garlic cloves, and salt on a baking tray.', timerSec: 0, refs: ['Tomato', 'Onion', 'Garlic', 'Olive Oil', 'Salt'], beginnerTip: 'Spreading ingredients in one layer lets them caramelize rather than steam.' },
      { text: 'Roast at 200°C (400°F) until the edges are lightly charred and tomatoes are soft and juicy.', timerSec: 1500, refs: [], beginnerTip: 'Roasting concentrates the natural sweetness of tomatoes.' },
      { text: 'Transfer everything to a pot with vegetable broth and fresh basil. Blend until velvety smooth.', timerSec: 120, refs: ['Vegetable Broth', 'Fresh Basil'], beginnerTip: 'Equipment: An immersion blender or countertop blender (let soup cool slightly first).' },
      { text: 'Simmer for 5 minutes, taste for seasoning, and serve hot.', timerSec: 300, refs: [], beginnerTip: 'Drizzle with olive oil or serve with crusty bread for dipping.' },
    ],
  },
  {
    id: 'spiced-red-lentil-soup',
    name: 'Golden Spiced Red Lentil Soup',
    category: 'Soups',
    difficulty: 'Easy',
    prepTime: 10,
    cookTime: 25,
    servings: 4,
    dietary: ['Vegan', 'Gluten-Free', 'High-Protein'],
    beginnerFriendly: true,
    featured: false,
    popular: true,
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=80',
    description: 'Warm, golden Middle Eastern-inspired lentil soup simmered with cumin, turmeric, carrots, and finished with bright lemon juice.',
    healthBenefits: 'Excellent source of plant-based protein, dietary fiber, iron, and anti-inflammatory turmeric.',
    nutrition: { calories: 295, protein: 16, carbs: 46, fat: 6, fiber: 11 },
    ingredients: [
      { name: 'Lentils', amount: 1.5, unit: 'cups', essential: true },
      { name: 'Carrot', amount: 2, unit: 'medium', essential: true },
      { name: 'Onion', amount: 1, unit: 'large', essential: true },
      { name: 'Garlic', amount: 3, unit: 'cloves', essential: true },
      { name: 'Cumin', amount: 1.5, unit: 'tsp', essential: true },
      { name: 'Turmeric', amount: 1, unit: 'tsp', essential: true },
      { name: 'Vegetable Broth', amount: 4, unit: 'cups', essential: true },
      { name: 'Lemon', amount: 1, unit: 'whole', essential: false },
    ],
    steps: [
      { text: 'Sauté diced onion, carrot, and garlic in olive oil over medium heat until softened.', timerSec: 300, refs: ['Onion', 'Carrot', 'Garlic'], beginnerTip: 'Dice carrots into small, even pieces so they cook quickly.' },
      { text: 'Stir in cumin and turmeric for 30 seconds until deeply aromatic.', timerSec: 30, refs: ['Cumin', 'Turmeric'], beginnerTip: 'Toasting spices in warm oil unlocks their full aroma.' },
      { text: 'Add rinsed lentils and vegetable broth. Bring to a boil, then lower heat and simmer gently until lentils are tender.', timerSec: 1200, refs: ['Lentils', 'Vegetable Broth'], beginnerTip: 'Red lentils break down naturally to create a creamy texture.' },
      { text: 'Blend partially for a rustic creamy soup and finish with fresh lemon juice.', timerSec: 0, refs: ['Lemon'], beginnerTip: 'A squeeze of lemon right before serving wakes up all the warm spices.' },
    ],
  },
  {
    id: 'pesto-basil-pasta',
    name: 'Fresh Basil Pesto Spaghetti',
    category: 'Main Courses',
    difficulty: 'Easy',
    prepTime: 5,
    cookTime: 12,
    servings: 3,
    dietary: ['Vegetarian'],
    beginnerFriendly: true,
    featured: false,
    popular: true,
    image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1200&q=80',
    description: 'Al dente spaghetti tossed in vibrant green basil pesto, silky pasta water, shaved parmesan, and toasted pine nuts.',
    healthBenefits: 'Rich in antioxidants from fresh basil, healthy fats from olive oil and pine nuts, and quick energy.',
    nutrition: { calories: 460, protein: 14, carbs: 59, fat: 19, fiber: 3 },
    ingredients: [
      { name: 'Spaghetti', amount: 300, unit: 'g', essential: true },
      { name: 'Pesto', amount: 0.5, unit: 'cup', essential: true },
      { name: 'Parmesan', amount: 0.3, unit: 'cup', essential: false },
      { name: 'Pine Nuts', amount: 2, unit: 'tbsp', essential: false },
      { name: 'Salt', amount: 1, unit: 'tbsp', essential: true },
    ],
    steps: [
      { text: 'Bring a large pot of salted water to a rolling boil. Add spaghetti and cook until al dente.', timerSec: 540, refs: ['Spaghetti', 'Salt'], beginnerTip: 'Al dente means tender with a slight firm bite in the center.' },
      { text: 'Reserve 1/2 cup of the starchy pasta water before draining the spaghetti.', timerSec: 0, refs: [], beginnerTip: 'Starchy pasta water is the secret to making pesto cling smoothly to every strand.' },
      { text: 'Return warm pasta to the pot off the heat. Toss with pesto and splashes of pasta water until glossy.', timerSec: 60, refs: ['Pesto'], beginnerTip: 'Tossing off the heat keeps the basil bright emerald green.' },
      { text: 'Top with shaved parmesan and toasted pine nuts.', timerSec: 0, refs: ['Parmesan', 'Pine Nuts'], beginnerTip: 'Toast pine nuts in a dry pan for 2 minutes for extra crunch.' },
    ],
  },
  {
    id: 'mediterranean-chickpea-bowl',
    name: 'Mediterranean Roasted Chickpea Bowl',
    category: 'Main Courses',
    difficulty: 'Easy',
    prepTime: 10,
    cookTime: 20,
    servings: 2,
    dietary: ['Vegan', 'Gluten-Free', 'High-Protein'],
    beginnerFriendly: true,
    featured: false,
    popular: false,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=80',
    description: 'Crispy spiced chickpeas over fluffy quinoa with cucumber, juicy tomatoes, creamy avocado, and lemon-tahini dressing.',
    healthBenefits: 'Complete plant-based meal bursting with fiber, plant protein, potassium, and anti-inflammatory fats.',
    nutrition: { calories: 445, protein: 16, carbs: 54, fat: 19, fiber: 12 },
    ingredients: [
      { name: 'Chickpeas', amount: 1.5, unit: 'cups', essential: true },
      { name: 'Quinoa', amount: 1, unit: 'cup', essential: true },
      { name: 'Cucumber', amount: 1, unit: 'medium', essential: true },
      { name: 'Tomato', amount: 1, unit: 'large', essential: true },
      { name: 'Avocado', amount: 1, unit: 'ripe', essential: false },
      { name: 'Tahini', amount: 2, unit: 'tbsp', essential: true },
      { name: 'Lemon', amount: 1, unit: 'whole', essential: true },
      { name: 'Paprika', amount: 1, unit: 'tsp', essential: false },
    ],
    steps: [
      { text: 'Simmer quinoa in 2 cups water until tender and fluffy.', timerSec: 900, refs: ['Quinoa'], beginnerTip: 'Rinse quinoa before cooking to remove its natural slightly bitter coating.' },
      { text: 'Toss chickpeas with olive oil and paprika. Roast or pan-fry until crisp and golden.', timerSec: 600, refs: ['Chickpeas', 'Paprika'], beginnerTip: 'Pat chickpeas dry first so they crisp up beautifully.' },
      { text: 'Whisk tahini with lemon juice, 2 tbsp warm water, and a pinch of salt until smooth and pourable.', timerSec: 0, refs: ['Tahini', 'Lemon'], beginnerTip: 'Tahini thickens first, then turns silky smooth as you add warm water.' },
      { text: 'Assemble bowls with quinoa, crispy chickpeas, chopped cucumber, tomato, avocado, and drizzle with tahini dressing.', timerSec: 0, refs: ['Cucumber', 'Tomato', 'Avocado'], beginnerTip: 'Enjoy warm or chilled—it also makes a great lunch prep!' },
    ],
  },
  {
    id: 'crispy-garlic-hummus',
    name: 'Silky Classic Tahini Hummus',
    category: 'Snacks',
    difficulty: 'Easy',
    prepTime: 10,
    cookTime: 0,
    servings: 6,
    dietary: ['Vegan', 'Gluten-Free'],
    beginnerFriendly: true,
    featured: false,
    popular: true,
    image: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?auto=format&fit=crop&w=1200&q=80',
    description: 'Ultra-smooth whipped chickpea hummus swirled with cold-pressed olive oil, lemon juice, roasted garlic, and smoked paprika.',
    healthBenefits: 'High in plant fiber, healthy fats from sesame tahini and olive oil, and steady-energy complex carbs.',
    nutrition: { calories: 165, protein: 5, carbs: 14, fat: 10, fiber: 4 },
    ingredients: [
      { name: 'Chickpeas', amount: 2, unit: 'cups', essential: true },
      { name: 'Tahini', amount: 0.3, unit: 'cup', essential: true },
      { name: 'Lemon', amount: 1, unit: 'whole', essential: true },
      { name: 'Garlic', amount: 1, unit: 'clove', essential: true },
      { name: 'Olive Oil', amount: 2, unit: 'tbsp', essential: true },
      { name: 'Paprika', amount: 0.5, unit: 'tsp', essential: false },
      { name: 'Cumin', amount: 0.5, unit: 'tsp', essential: false },
    ],
    steps: [
      { text: 'Combine tahini and lemon juice in a food processor and whip for 1 minute until pale and fluffy.', timerSec: 60, refs: ['Tahini', 'Lemon'], beginnerTip: 'Whipping tahini and lemon first is the secret to restaurant-style fluffy hummus.' },
      { text: 'Add garlic, cumin, chickpeas, and 2–3 tablespoons ice water. Blend until ultra-smooth.', timerSec: 120, refs: ['Garlic', 'Cumin', 'Chickpeas'], beginnerTip: 'Ice water helps whip air into the hummus and keeps the color bright.' },
      { text: 'Spoon into a shallow bowl, create swirls with the back of a spoon, drizzle with olive oil, and dust with paprika.', timerSec: 0, refs: ['Olive Oil', 'Paprika'], beginnerTip: 'Serve with warm flatbread, carrots, or crisp cucumber sticks.' },
    ],
  },
  {
    id: 'bruschetta-tomato-crostini',
    name: 'Heirloom Tomato & Basil Bruschetta',
    category: 'Snacks',
    difficulty: 'Easy',
    prepTime: 12,
    cookTime: 5,
    servings: 4,
    dietary: ['Vegetarian', 'Vegan'],
    beginnerFriendly: true,
    featured: false,
    popular: false,
    image: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?auto=format&fit=crop&w=1200&q=80',
    description: 'Warm garlic-rubbed toasted bread piled high with juicy ripe tomatoes, fresh basil ribbons, and aged balsamic glaze.',
    healthBenefits: 'Light, refreshing appetizer packed with vitamin C and antioxidant-rich olive oil.',
    nutrition: { calories: 190, protein: 5, carbs: 26, fat: 8, fiber: 2 },
    ingredients: [
      { name: 'Bread', amount: 8, unit: 'slices', essential: true },
      { name: 'Tomato', amount: 4, unit: 'medium', essential: true },
      { name: 'Fresh Basil', amount: 0.25, unit: 'cup', essential: true },
      { name: 'Garlic', amount: 2, unit: 'cloves', essential: true },
      { name: 'Olive Oil', amount: 2, unit: 'tbsp', essential: true },
      { name: 'Balsamic Vinegar', amount: 1, unit: 'tbsp', essential: false },
    ],
    steps: [
      { text: 'Finely dice tomatoes and toss with chopped basil, olive oil, and salt. Let marinate for 10 minutes.', timerSec: 600, refs: ['Tomato', 'Fresh Basil', 'Olive Oil'], beginnerTip: 'Resting lets the juices mingle with the oil and herbs.' },
      { text: 'Toast sliced bread until golden and crisp. Lightly rub one side with a cut clove of raw garlic.', timerSec: 180, refs: ['Bread', 'Garlic'], beginnerTip: 'The rough toast acts like a grater, giving subtle garlic flavor.' },
      { text: 'Spoon the marinated tomato mixture onto the toast and drizzle with balsamic vinegar.', timerSec: 0, refs: ['Balsamic Vinegar'], beginnerTip: 'Assemble right before serving to keep the bread crisp.' },
    ],
  },
  {
    id: 'no-bake-chocolate-mousse',
    name: 'No-Bake Dark Chocolate Mousse',
    category: 'Desserts',
    difficulty: 'Easy',
    prepTime: 15,
    cookTime: 0,
    servings: 4,
    dietary: ['Vegetarian', 'Gluten-Free'],
    beginnerFriendly: true,
    featured: true,
    popular: true,
    image: 'https://images.unsplash.com/photo-1541783245831-57d6fb0926d3?auto=format&fit=crop&w=1200&q=80',
    description: 'Decadent, airy dark chocolate mousse whipped effortlessly with no oven required, finished with a whisper of vanilla and sea salt.',
    healthBenefits: 'Dark chocolate (70%+) provides rich cocoa flavanols and minerals like magnesium and iron.',
    nutrition: { calories: 365, protein: 5, carbs: 26, fat: 28, fiber: 4 },
    ingredients: [
      { name: 'Dark Chocolate', amount: 180, unit: 'g', essential: true },
      { name: 'Heavy Cream', amount: 1.5, unit: 'cups', essential: true },
      { name: 'Sugar', amount: 2, unit: 'tbsp', essential: false },
      { name: 'Vanilla Extract', amount: 1, unit: 'tsp', essential: false },
      { name: 'Berries', amount: 0.5, unit: 'cup', essential: false },
    ],
    steps: [
      { text: 'Melt chopped dark chocolate gently with 1/2 cup heavy cream (microwave in 20-second bursts or double boiler). Let cool to lukewarm.', timerSec: 120, refs: ['Dark Chocolate', 'Heavy Cream'], beginnerTip: 'Do not rush melting chocolate—gentle heat keeps it glossy and smooth.' },
      { text: 'Whip the remaining 1 cup cold heavy cream with sugar and vanilla until soft peaks form.', timerSec: 180, refs: ['Heavy Cream', 'Sugar', 'Vanilla Extract'], beginnerTip: 'Soft peaks gently curl over when you lift the whisk.' },
      { text: 'Gently fold one-third of whipped cream into the cooled chocolate to lighten it, then fold in the rest.', timerSec: 0, refs: [], beginnerTip: 'Use a spatula in sweeping figure-8 motions to preserve the airy volume.' },
      { text: 'Spoon into small glasses, chill for 1 hour, and top with fresh berries.', timerSec: 3600, refs: ['Berries'], beginnerTip: 'No oven needed—chilling sets the mousse into a cloud-like texture.' },
    ],
  },
  {
    id: 'warm-date-walnut-oat-bars',
    name: 'Spiced Date & Walnut Oat Bites',
    category: 'Desserts',
    difficulty: 'Easy',
    prepTime: 12,
    cookTime: 0,
    servings: 8,
    dietary: ['Vegan', 'Gluten-Free'],
    beginnerFriendly: true,
    featured: false,
    popular: false,
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=1200&q=80',
    description: 'Naturally sweetened no-bake energy bites made with caramel-rich dates, rolled oats, crunchy walnuts, and warm cinnamon.',
    healthBenefits: 'Naturally sweetened with whole dates—rich in fiber, potassium, and brain-supporting walnut omega-3s.',
    nutrition: { calories: 175, protein: 4, carbs: 24, fat: 8, fiber: 3 },
    ingredients: [
      { name: 'Dates', amount: 1.5, unit: 'cups', essential: true },
      { name: 'Oats', amount: 1, unit: 'cup', essential: true },
      { name: 'Walnuts', amount: 0.75, unit: 'cup', essential: true },
      { name: 'Cinnamon', amount: 1, unit: 'tsp', essential: false },
      { name: 'Cocoa Powder', amount: 2, unit: 'tbsp', essential: false },
    ],
    steps: [
      { text: 'Remove pits from dates. If firm, soak them in warm water for 5 minutes and drain well.', timerSec: 300, refs: ['Dates'], beginnerTip: 'Soft dates blend smoothly and bind the bites together naturally.' },
      { text: 'Pulse oats, walnuts, cinnamon, and cocoa powder in a food processor until finely chopped.', timerSec: 45, refs: ['Oats', 'Walnuts', 'Cinnamon', 'Cocoa Powder'], beginnerTip: 'Leave a few tiny walnut bits for a pleasant crunch.' },
      { text: 'Add dates and blend until a sticky dough forms that holds together when pressed.', timerSec: 60, refs: ['Dates'], beginnerTip: 'Test by pinching a small amount between your fingers.' },
      { text: 'Roll into 16 small bite-sized balls and chill for 20 minutes before enjoying.', timerSec: 1200, refs: [], beginnerTip: 'Store in the fridge for a quick wholesome dessert or afternoon snack.' },
    ],
  },
  {
    id: 'iced-cardamom-honey-latte',
    name: 'Iced Cardamom & Honey Oat Latte',
    category: 'Drinks',
    difficulty: 'Easy',
    prepTime: 5,
    cookTime: 2,
    servings: 2,
    dietary: ['Vegetarian', 'Gluten-Free'],
    beginnerFriendly: true,
    featured: true,
    popular: true,
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=1200&q=80',
    description: 'Chilled espresso infused with fragrant crushed green cardamom, raw blossom honey, and creamy cold milk over ice.',
    healthBenefits: 'Cardamom supports digestion and pairs naturally with coffee antioxidants for gentle alertness.',
    nutrition: { calories: 135, protein: 4, carbs: 19, fat: 5, fiber: 1 },
    ingredients: [
      { name: 'Coffee', amount: 2, unit: 'shots', essential: true },
      { name: 'Milk', amount: 1.5, unit: 'cups', essential: true },
      { name: 'Honey', amount: 2, unit: 'tbsp', essential: true },
      { name: 'Cardamom', amount: 0.5, unit: 'tsp', essential: true },
    ],
    steps: [
      { text: 'Brew fresh strong coffee or espresso and immediately stir in ground cardamom and honey until fully dissolved.', timerSec: 60, refs: ['Coffee', 'Cardamom', 'Honey'], beginnerTip: 'Stirring honey into hot coffee helps it melt effortlessly.' },
      { text: 'Fill two tall glasses with plenty of ice cubes and pour in cold milk.', timerSec: 0, refs: ['Milk'], beginnerTip: 'Use oat or almond milk for a dairy-free twist.' },
      { text: 'Slowly pour the spiced honey coffee over the cold milk for a beautiful layered look.', timerSec: 0, refs: [], beginnerTip: 'Stir gently before sipping to blend all flavors.' },
    ],
  },
  {
    id: 'fresh-mint-lemon-cooler',
    name: 'Garden Mint & Lemon Citrus Cooler',
    category: 'Drinks',
    difficulty: 'Easy',
    prepTime: 6,
    cookTime: 0,
    servings: 3,
    dietary: ['Vegan', 'Gluten-Free'],
    beginnerFriendly: true,
    featured: false,
    popular: true,
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=1200&q=80',
    description: 'Crisp, sparkling botanical refresher crafted from freshly squeezed lemons, gently muddled mint leaves, and a touch of honey.',
    healthBenefits: 'Ultra-hydrating and rich in vitamin C to refresh and revitalize on warm days.',
    nutrition: { calories: 68, protein: 0, carbs: 18, fat: 0, fiber: 1 },
    ingredients: [
      { name: 'Lemon', amount: 3, unit: 'whole', essential: true },
      { name: 'Mint', amount: 0.5, unit: 'cup', essential: true },
      { name: 'Honey', amount: 3, unit: 'tbsp', essential: true },
      { name: 'Lime', amount: 1, unit: 'whole', essential: false },
    ],
    steps: [
      { text: 'Squeeze juice from lemons and lime into a pitcher, catching any seeds.', timerSec: 0, refs: ['Lemon', 'Lime'], beginnerTip: 'Roll lemons firmly on the counter before cutting to release more juice.' },
      { text: 'Gently muddle fresh mint leaves with honey to release their fragrant essential oils.', timerSec: 0, refs: ['Mint', 'Honey'], beginnerTip: 'Press lightly—tearing the leaves makes the drink bitter.' },
      { text: 'Add 3 cups chilled water and plenty of ice. Stir well and garnish with mint sprigs.', timerSec: 0, refs: [], beginnerTip: 'Swap still water for sparkling water for a festive fizz.' },
    ],
  },
  {
    id: 'creamy-mushroom-risotto',
    name: 'Wild Mushroom & Parmesan Risotto',
    category: 'Main Courses',
    difficulty: 'Hard',
    prepTime: 15,
    cookTime: 35,
    servings: 4,
    dietary: ['Vegetarian', 'Gluten-Free'],
    beginnerFriendly: false,
    featured: false,
    popular: false,
    image: 'https://images.unsplash.com/photo-1633964913295-ceb43826e7c9?auto=format&fit=crop&w=1200&q=80',
    description: 'Luxuriously creamy Italian arborio rice slowly stirred with warm broth, earthy sautéed mushrooms, white garlic, and aged parmesan.',
    healthBenefits: 'Provides energizing complex carbs alongside B-vitamins and immune-supporting antioxidants from mushrooms.',
    nutrition: { calories: 470, protein: 14, carbs: 64, fat: 17, fiber: 3 },
    ingredients: [
      { name: 'Arborio Rice', amount: 1.5, unit: 'cups', essential: true },
      { name: 'Mushrooms', amount: 300, unit: 'g', essential: true },
      { name: 'Vegetable Broth', amount: 4.5, unit: 'cups', essential: true },
      { name: 'Onion', amount: 1, unit: 'medium', essential: true },
      { name: 'Garlic', amount: 3, unit: 'cloves', essential: true },
      { name: 'Butter', amount: 3, unit: 'tbsp', essential: true },
      { name: 'Parmesan', amount: 0.75, unit: 'cup', essential: true },
    ],
    steps: [
      { text: 'Warm vegetable broth in a saucepan and keep it on very low heat beside your skillet.', timerSec: 0, refs: ['Vegetable Broth'], beginnerTip: 'Adding warm broth keeps the rice cooking steadily without dropping pan temperature.' },
      { text: 'Sauté sliced mushrooms in 1 tbsp butter until deeply golden and crispy on the edges. Set aside.', timerSec: 360, refs: ['Mushrooms', 'Butter'], beginnerTip: 'Avoid crowding the mushrooms so they brown instead of steaming.' },
      { text: 'Cook finely diced onion and garlic until soft. Stir in arborio rice for 2 minutes until edges look translucent.', timerSec: 240, refs: ['Onion', 'Garlic', 'Arborio Rice'], beginnerTip: 'Toasting the rice helps every grain keep a tender bite.' },
      { text: 'Add warm broth one ladle at a time, stirring often and waiting until absorbed before adding the next ladle.', timerSec: 1200, refs: ['Vegetable Broth'], beginnerTip: 'Patience makes risotto silky—stirring releases the rice starch naturally.' },
      { text: 'Remove from heat. Stir in remaining butter, parmesan, and golden mushrooms. Rest 2 minutes and serve.', timerSec: 120, refs: ['Butter', 'Parmesan', 'Mushrooms'], beginnerTip: 'Risotto should gently spread out on the plate, not stand in a stiff mound.' },
    ],
  },
  {
    id: 'berry-banana-yogurt-bowl',
    name: 'Honeyed Berry & Banana Yogurt Parfait',
    category: 'Breakfast',
    difficulty: 'Easy',
    prepTime: 5,
    cookTime: 0,
    servings: 2,
    dietary: ['Vegetarian', 'Gluten-Free', 'High-Protein'],
    beginnerFriendly: true,
    featured: false,
    popular: true,
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1200&q=80',
    description: 'Thick creamy Greek yogurt layered with sliced ripe banana, sweet garden berries, toasted almonds, and a golden drizzle of honey.',
    healthBenefits: 'High in gut-friendly probiotics, protein, calcium, and colorful berry antioxidants.',
    nutrition: { calories: 290, protein: 16, carbs: 36, fat: 10, fiber: 5 },
    ingredients: [
      { name: 'Greek Yogurt', amount: 1.5, unit: 'cups', essential: true },
      { name: 'Berries', amount: 1, unit: 'cup', essential: true },
      { name: 'Banana', amount: 1, unit: 'medium', essential: true },
      { name: 'Honey', amount: 2, unit: 'tbsp', essential: false },
      { name: 'Almonds', amount: 2, unit: 'tbsp', essential: false },
    ],
    steps: [
      { text: 'Spoon thick Greek yogurt into two chilled bowls.', timerSec: 0, refs: ['Greek Yogurt'], beginnerTip: 'Using chilled bowls keeps the yogurt crisp and refreshing.' },
      { text: 'Slice banana into coins and arrange alongside fresh washed berries.', timerSec: 0, refs: ['Banana', 'Berries'], beginnerTip: 'Slice bananas right before serving so they stay bright.' },
      { text: 'Top with chopped almonds and finish with a ribbon of honey.', timerSec: 0, refs: ['Almonds', 'Honey'], beginnerTip: 'Add oats for extra crunch and staying power.' },
    ],
  },
];

// Category showcase images
const CATEGORY_META = {
  'Main Courses': { image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80', desc: 'Comforting weeknight dinners & elevated plates' },
  Snacks: { image: 'https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=800&q=80', desc: 'Crisp bites, creamy dips & sharing plates' },
  Desserts: { image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80', desc: 'Silky mousses, no-bake treats & sweet moments' },
  Drinks: { image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80', desc: 'Craft iced lattes, citrus coolers & infusions' },
  Breakfast: { image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80', desc: 'Nourishing bowls, toasts & golden pancakes' },
  Soups: { image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80', desc: 'Velvety roasted bowls & spiced comfort broths' },
};

// ============================================================================
// 5. UTILITY FUNCTIONS (FRACTIONS, MATCHING ALGORITHM, STORAGE)
// ============================================================================
const formatAmount = (num) => {
  if (Number.isInteger(num)) return String(num);
  const rounded = Math.round(num * 4) / 4;
  const whole = Math.floor(rounded);
  const frac = rounded - whole;
  const fracMap = { 0.25: '¼', 0.5: '½', 0.75: '¾' };
  if (frac === 0) return String(whole);
  return whole > 0 ? `${whole} ${fracMap[frac] || frac.toFixed(1)}` : fracMap[frac] || rounded.toFixed(1);
};

const formatTimer = (sec) => {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
};

const loadLS = (key, fallback) => {
  try {
    const raw = localStorage.getItem(`miseva_${key}`);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const saveLS = (key, val) => {
  try {
    localStorage.setItem(`miseva_${key}`, JSON.stringify(val));
  } catch {
    // ignore quota errors
  }
};

const computeRecipeMatch = (recipe, inventoryNames, excludedNames = []) => {
  const invSet = new Set(inventoryNames.map((n) => n.toLowerCase().trim()));
  const excSet = new Set(excludedNames.map((n) => n.toLowerCase().trim()));

  const hasExcluded = recipe.ingredients.some((i) => excSet.has(i.name.toLowerCase()));
  const essential = recipe.ingredients.filter((i) => i.essential);
  const optional = recipe.ingredients.filter((i) => !i.essential);

  const ownedEssential = essential.filter((i) => invSet.has(i.name.toLowerCase()));
  const missingEssential = essential.filter((i) => !invSet.has(i.name.toLowerCase()));
  const ownedOptional = optional.filter((i) => invSet.has(i.name.toLowerCase()));
  const missingOptional = optional.filter((i) => !invSet.has(i.name.toLowerCase()));

  const essentialPct = essential.length ? Math.round((ownedEssential.length / essential.length) * 100) : 100;
  const totalOwned = ownedEssential.length + ownedOptional.length;
  const overallPct = recipe.ingredients.length ? Math.round((totalOwned / recipe.ingredients.length) * 100) : 100;

  let tier = 'Partial Match';
  if (missingEssential.length === 0) tier = '100% Match';
  else if (essentialPct >= 60) tier = 'High Match';

  return {
    essentialPct,
    overallPct,
    tier,
    hasExcluded,
    missingEssential,
    missingOptional,
    ownedCount: totalOwned,
    totalCount: recipe.ingredients.length,
  };
};

// Local smart AI fallback when offline or API returns no response
const generateLocalAiReply = (prompt, inventory, activeRecipe, lang) => {
  const q = prompt.toLowerCase();
  const invNames = inventory.map((i) => i.name.toLowerCase());

  if (q.includes('butter') || q.includes('substitute') || q.includes('replace') || q.includes('بديل') || q.includes('زبدة')) {
    return lang === 'ar'
      ? `يمكنك استبدال الزبدة بناءً على نوع الوصفة:\n\n• **للطهي والقلي:** استخدم **زيت الزيتون** (¾ ملعقة كبيرة لكل ملعقة زبدة) لنكهة متوازنة ودهون صحية.\n• **للخبز والكيك:** استخدم **الزبادي اليوناني** (نصف الكمية) أو **زيت جوز الهند** (1:1) للحفاظ على الطراوة.\n\n*ملاحظة: يعتمد البديل الأفضل على ما إذا كانت الوصفة للخبز أم للصلصة.*`
      : `Here are the smartest **butter substitutions** depending on what you're cooking:\n\n• **Sautéing & Savory Sauces:** Use **Olive Oil** (¾ tbsp per 1 tbsp butter). Lighter mouthfeel and heart-healthy.\n• **Baking (Muffins/Cakes):** Use **Greek Yogurt** (½ cup per 1 cup butter) for moisture and extra protein, or **Coconut Oil** (1:1) for dairy-free richness.\n\n*Tip: Avoid swapping Greek yogurt for butter when frying.*`;
  }

  if (q.includes('no oven') || q.includes('dessert') || q.includes('without an oven') || q.includes('حلى') || q.includes('بدون فرن')) {
    return lang === 'ar'
      ? `إليك وصفتان موثوقتان من قاعدة بيانات **MISEVA** لا تحتاجان إلى فرن:\n\n1. **موس الشوكولاتة الداكنة بدون فرن** (15 دقيقة تحضير، سهل).\n2. **كرات الشوفان والتمر والجوز** (12 دقيقة تحضير، نباتي وخالي من الغلوتين).\n\nيمكنك فتح أي منهما من صفحة "استكشف الوصفات" لبدء الطبخ فوراً!`
      : `From our **verified MISEVA database**, here are two effortless no-oven desserts:\n\n1. **No-Bake Dark Chocolate Mousse** — 15 min prep, silky and airy, only 3 core ingredients.\n2. **Spiced Date & Walnut Oat Bites** — 12 min prep, naturally sweetened, vegan & gluten-free.\n\nHead to **Discover** or ask me to walk you through either step-by-step!`;
  }

  if (q.includes('beginner') || q.includes('easy') || q.includes('مبتدئ') || q.includes('سهل')) {
    return lang === 'ar'
      ? `أنصحك بالبدء بـ **وصفات وضع المبتدئين الموثقة** في MISEVA:\n\n• **توست الأفوكادو بالبيض** (13 دقيقة)\n• **سلمون محمر بالليمون والأعشاب** (22 دقيقة)\n• **سباغيتي بالبيستو والريحان الطازج** (17 دقيقة)\n\nكل وصفة تتضمن شرحاً للمصطلحات والأدوات المطلوبة ونصائح لمعرفة وقت النضج!`
      : `Here are three fantastic **beginner-friendly verified recipes** in MISEVA:\n\n• **Herb Poached Egg Avocado Toast** (13 min total)\n• **Fresh Basil Pesto Spaghetti** (17 min total)\n• **Lemon Herb Pan-Seared Salmon** (22 min total)\n\nTurn on **Beginner Mode** inside any recipe page for equipment tips, term explanations, and doneness cues!`;
  }

  if (q.includes('eggs') && q.includes('milk') && q.includes('flour')) {
    return lang === 'ar'
      ? `بمكونات **البيض، الحليب، والدقيق** يمكنك تحضير **بان كيك الفانيليا الذهبي** الموجود في قاعدة بيانات MISEVA!\n\nستحتاج أيضاً إلى القليل من السكر والبيكنج باودر والزبدة (اختياري). إنه سهل جداً ومثالي للفطور!`
      : `With **eggs, milk, and flour**, you're just steps away from our verified **Golden Vanilla Buttermilk Pancakes**!\n\n• **You have:** Eggs, Milk, Flour\n• **Helpful extras:** Baking powder (for fluffiness), sugar, and a touch of butter.\n\nNo baking powder? Whisk the egg white separately until frothy and fold it in gently for natural lift!`;
  }

  // Match user inventory
  const scored = RECIPES.map((r) => ({ r, m: computeRecipeMatch(r, invNames) }))
    .sort((a, b) => b.m.essentialPct - a.m.essentialPct)
    .slice(0, 3);

  return lang === 'ar'
    ? `بناءً على مكونات مطبخك الحالية (${inventory.length} مكون)، إليك أقرب الوصفات الموثقة من **MISEVA**:\n\n${scored.map((s, i) => `${i + 1}. **${s.r.name}** — ${s.m.tier} (${s.m.missingEssential.length ? `ناقص: ${s.m.missingEssential.map((x) => x.name).join('، ')}` : 'كل الأساسيات متوفرة!'})`).join('\n')}${activeRecipe ? `\n\nأنا مطّلع أيضاً على وصفتك النشطة: **${activeRecipe.name}**. اسألني عن أي خطوة!` : ''}`
    : `Based on your current kitchen inventory (**${inventory.length} ingredients**), here are your best **verified MISEVA database matches**:\n\n${scored.map((s, i) => `${i + 1}. **${s.r.name}** — ${s.m.tier} (${s.m.missingEssential.length ? `Missing: ${s.m.missingEssential.map((x) => x.name).join(', ')}` : 'All essential ingredients ready!'})`).join('\n')}${activeRecipe ? `\n\nI also have context for your active recipe: **${activeRecipe.name}**. Ask me to explain any step or suggest a swap!` : ''}`;
};

// ============================================================================
// 6. MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  // Persisted state
  const [lang, setLang] = useState(() => loadLS('lang', 'en'));
  const [theme, setTheme] = useState(() => loadLS('theme', 'light'));
  const [inventory, setInventory] = useState(() =>
    loadLS('inventory', [
      { id: 'inv-1', name: 'Eggs', qty: 6, unit: 'pcs', expires: '' },
      { id: 'inv-2', name: 'Milk', qty: 1, unit: 'L', expires: '2026-12-26' },
      { id: 'inv-3', name: 'Flour', qty: 500, unit: 'g', expires: '' },
      { id: 'inv-4', name: 'Olive Oil', qty: 1, unit: 'bottle', expires: '' },
      { id: 'inv-5', name: 'Garlic', qty: 1, unit: 'bulb', expires: '' },
      { id: 'inv-6', name: 'Lemon', qty: 3, unit: 'pcs', expires: '2026-12-27' },
      { id: 'inv-7', name: 'Salt', qty: 1, unit: 'jar', expires: '' },
      { id: 'inv-8', name: 'Tomato', qty: 4, unit: 'pcs', expires: '2026-12-25' },
    ])
  );
  const [excludedIngredients, setExcludedIngredients] = useState(() => loadLS('excluded', []));
  const [favorites, setFavorites] = useState(() => loadLS('favorites', ['lemon-herb-salmon', 'no-bake-chocolate-mousse']));
  const [collections, setCollections] = useState(() =>
    loadLS('collections', [
      { id: 'col-1', name: 'Weeknight Dinners', recipeIds: ['lemon-herb-salmon'] },
      { id: 'col-2', name: 'Desserts to Try', recipeIds: ['no-bake-chocolate-mousse'] },
    ])
  );
  const [profile, setProfile] = useState(() =>
    loadLS('profile', {
      name: 'Guest Chef',
      level: 'Intermediate',
      dietary: ['High-Protein'],
    })
  );

  // Navigation & UI state
  const [page, setPage] = useState('home');
  const [selectedRecipeId, setSelectedRecipeId] = useState('lemon-herb-salmon');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [beginnerMode, setBeginnerMode] = useState(false);
  const [toast, setToast] = useState(null);
  const [timerDrawerOpen, setTimerDrawerOpen] = useState(false);

  // Real timestamp-based multi-timers
  const [timers, setTimers] = useState([]);
  const [nowTick, setNowTick] = useState(Date.now());

  // AI Chef chat state
  const [aiMessages, setAiMessages] = useState([
    {
      role: 'assistant',
      source: 'MISEVA AI Chef',
      text: "Hello! I'm your MISEVA AI Chef. I can see the ingredients in your kitchen and help you discover recipes, explain cooking steps, or suggest smart substitutions. What would you like to cook today?",
    },
  ]);
  const [aiLoading, setAiLoading] = useState(false);

  const t = I18N[lang];
  const isRTL = lang === 'ar';
  const isDark = theme === 'dark';

  // Load Google Fonts dynamically
  useEffect(() => {
    const linkId = 'miseva-google-fonts';
    if (!document.getElementById(linkId)) {
      const link = document.createElement('link');
      link.id = linkId;
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Manrope:wght@500;600;700;800&display=swap';
      document.head.appendChild(link);
    }
  }, []);

  // Persist changes
  useEffect(() => saveLS('lang', lang), [lang]);
  useEffect(() => saveLS('theme', theme), [theme]);
  useEffect(() => saveLS('inventory', inventory), [inventory]);
  useEffect(() => saveLS('excluded', excludedIngredients), [excludedIngredients]);
  useEffect(() => saveLS('favorites', favorites), [favorites]);
  useEffect(() => saveLS('collections', collections), [collections]);
  useEffect(() => saveLS('profile', profile), [profile]);

  // Global timer tick (reliable timestamp calculations)
  useEffect(() => {
    const hasRunning = timers.some((tm) => tm.running);
    if (!hasRunning) return;
    const id = setInterval(() => {
      const now = Date.now();
      setNowTick(now);
      setTimers((prev) =>
        prev.map((tm) => {
          if (!tm.running) return tm;
          const remaining = Math.max(0, (tm.endAt - now) / 1000);
          if (remaining === 0 && !tm.completed) {
            showToast(`⏰ Timer finished: ${tm.label}`);
            return { ...tm, running: false, remaining: 0, completed: true };
          }
          return { ...tm, remaining };
        })
      );
    }, 500);
    return () => clearInterval(id);
  }, [timers]);

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  }, []);

  const openRecipe = (id) => {
    setSelectedRecipeId(id);
    setPage('recipe-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigate = (target) => {
    setPage(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleFavorite = (id) => {
    setFavorites((prev) => {
      const exists = prev.includes(id);
      showToast(exists ? 'Removed from favorites' : 'Saved to favorites');
      return exists ? prev.filter((x) => x !== id) : [...prev, id];
    });
  };

  const addTimer = (label, seconds) => {
    const id = `tm-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const now = Date.now();
    setTimers((prev) => [
      ...prev,
      { id, label, total: seconds, remaining: seconds, running: true, endAt: now + seconds * 1000, completed: false },
    ]);
    showToast(`Timer started: ${label} (${formatTimer(seconds)})`);
  };

  const toggleTimer = (id) => {
    const now = Date.now();
    setTimers((prev) =>
      prev.map((tm) => {
        if (tm.id !== id) return tm;
        if (tm.running) {
          return { ...tm, running: false, remaining: Math.max(0, (tm.endAt - now) / 1000) };
        }
        const rem = tm.remaining > 0 ? tm.remaining : tm.total;
        return { ...tm, running: true, completed: false, endAt: now + rem * 1000 };
      })
    );
  };

  const resetTimer = (id) => {
    setTimers((prev) =>
      prev.map((tm) => (tm.id === id ? { ...tm, running: false, completed: false, remaining: tm.total } : tm))
    );
  };

  const removeTimer = (id) => {
    setTimers((prev) => prev.filter((tm) => tm.id !== id));
  };

  const inventoryNames = useMemo(() => inventory.map((i) => i.name), [inventory]);
  const activeRecipe = useMemo(() => RECIPES.find((r) => r.id === selectedRecipeId) || RECIPES[0], [selectedRecipeId]);

  const sendAiMessage = async (userText) => {
    const text = userText.trim();
    if (!text) return;
    setAiMessages((prev) => [...prev, { role: 'user', text }]);
    setAiLoading(true);

    const apiKey = ''; // Runtime-provided when available
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

    const systemPrompt = `You are MISEVA AI Chef, a warm, concise, expert culinary assistant for NIGHTWING INC.
Current user language: ${lang === 'ar' ? 'Arabic' : 'English'}. Reply strictly in this language.
User's current kitchen inventory: ${inventoryNames.join(', ') || 'none listed'}.
User's active recipe context: ${activeRecipe ? activeRecipe.name : 'none'}.
Rules: Never invent nutritional facts. Distinguish verified MISEVA recipes (${RECIPES.map((r) => r.name).join(', ')}) from general suggestions. Give clear, safe, practical cooking guidance.`;

    let replyText = null;
    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text }] }],
          systemInstruction: { parts: [{ text: systemPrompt }] },
        }),
      });
      if (response.ok) {
        const result = await response.json();
        replyText = result?.candidates?.[0]?.content?.parts?.[0]?.text || null;
      }
    } catch {
      replyText = null;
    }

    if (!replyText) {
      replyText = generateLocalAiReply(text, inventory, activeRecipe, lang);
    }

    setAiMessages((prev) => [...prev, { role: 'assistant', source: 'MISEVA AI Chef', text: replyText }]);
    setAiLoading(false);
  };

  // Shared surface tokens
  const surfaceBg = isDark ? 'bg-[#111A15] text-[#F3F0E5]' : 'bg-[#F3F0E5] text-[#252925]';
  const cardBg = isDark ? 'bg-[#17251E] border-[#283B30] text-[#F3F0E5]' : 'bg-white border-[#E5E0D0] text-[#252925]';
  const mutedText = isDark ? 'text-[#A7B99A]' : 'text-[#5A635A]';
  const navBg = isDark ? 'bg-[#17251E]/95 border-[#283B30]' : 'bg-[#F3F0E5]/95 border-[#E2DCC8]';

  // Reusable Recipe Card
  const RecipeCard = ({ recipe, showMatch = false }) => {
    const isFav = favorites.includes(recipe.id);
    const match = showMatch ? computeRecipeMatch(recipe, inventoryNames, excludedIngredients) : null;
    return (
      <div
        onClick={() => openRecipe(recipe.id)}
        className={`group rounded-2xl overflow-hidden border transition-all duration-300 cursor-pointer hover:-translate-y-1 hover:shadow-xl flex flex-col ${cardBg}`}
      >
        <div className="relative h-52 w-full overflow-hidden">
          <img
            src={recipe.image}
            alt={recipe.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#17251E]/60 via-transparent to-transparent" />
          <div className="absolute top-3 start-3 flex flex-wrap gap-1.5">
            <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#17251E]/85 text-[#F3F0E5] backdrop-blur-sm">
              {t.categories[recipe.category] || recipe.category}
            </span>
            {recipe.beginnerFriendly && (
              <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#A7B99A] text-[#17251E]">
                Beginner
              </span>
            )}
          </div>
          <button
            type="button"
            aria-label="Toggle favorite"
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite(recipe.id);
            }}
            className={`absolute top-3 end-3 p-2 rounded-full backdrop-blur-md transition-colors ${
              isFav ? 'bg-[#C98560] text-white' : 'bg-white/85 text-[#17251E] hover:bg-white'
            }`}
          >
            <Heart className="w-4 h-4" fill={isFav ? 'currentColor' : 'none'} />
          </button>
          {match && (
            <div className="absolute bottom-3 start-3">
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold shadow ${
                  match.tier === '100% Match'
                    ? 'bg-[#A7B99A] text-[#17251E]'
                    : match.tier === 'High Match'
                    ? 'bg-[#F3F0E5] text-[#17251E]'
                    : 'bg-[#C98560] text-white'
                }`}
              >
                {match.tier} • {match.essentialPct}%
              </span>
            </div>
          )}
        </div>
        <div className="p-4 sm:p-5 flex-1 flex flex-col">
          <h3 className="font-bold text-lg leading-snug line-clamp-2 mb-1.5 group-hover:text-[#C98560] transition-colors">
            {recipe.name}
          </h3>
          <p className={`text-sm line-clamp-2 mb-4 ${mutedText}`}>{recipe.description}</p>
          {match && match.missingEssential.length > 0 && (
            <div className="mb-3 text-xs bg-[#C98560]/10 text-[#C98560] px-2.5 py-1.5 rounded-lg">
              <strong>{t.labels.missing}:</strong> {match.missingEssential.map((x) => x.name).join(', ')}
            </div>
          )}
          <div className={`mt-auto pt-3 border-t flex items-center justify-between text-xs font-medium ${isDark ? 'border-[#283B30] text-[#A7B99A]' : 'border-[#F0ECE0] text-[#5A635A]'}`}>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> {recipe.prepTime + recipe.cookTime} {t.labels.min}
            </span>
            <span className="flex items-center gap-1">
              <ChefHat className="w-3.5 h-3.5" /> {t.difficulty[recipe.difficulty]}
            </span>
            <span className="flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-[#C98560]" /> {recipe.nutrition.calories} {t.labels.calories}
            </span>
          </div>
        </div>
      </div>
    );
  };

  // ========================================================================
  // PAGE 1: HOME
  // ========================================================================
  const HomePage = () => {
    const featured = RECIPES.filter((r) => r.featured).slice(0, 3);
    const beginner = RECIPES.filter((r) => r.beginnerFriendly).slice(0, 3);
    const popular = RECIPES.filter((r) => r.popular).slice(0, 3);

    const handleSurprise = () => {
      const pool = RECIPES.filter((r) => !computeRecipeMatch(r, inventoryNames, excludedIngredients).hasExcluded);
      const pick = pool[Math.floor(Math.random() * pool.length)] || RECIPES[0];
      openRecipe(pick.id);
    };

    return (
      <div className="space-y-16 pb-16">
        {/* Hero */}
        <section className={`rounded-3xl overflow-hidden border grid lg:grid-cols-12 items-center ${cardBg}`}>
          <div className="lg:col-span-7 p-8 sm:p-12 lg:p-16 space-y-6">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-[#17251E] text-[#F3F0E5]">
              <Sparkles className="w-3.5 h-3.5 text-[#C98560]" /> {t.hero.eyebrow}
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08]">
              {t.hero.headline}
            </h1>
            <p className={`text-base sm:text-lg max-w-xl leading-relaxed ${mutedText}`}>
              {t.hero.subtitle}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => navigate('ingredients')}
                className="px-7 py-3.5 rounded-full bg-[#17251E] text-[#F3F0E5] font-bold hover:bg-[#23372d] transition shadow-lg inline-flex items-center gap-2"
              >
                <ShoppingBasket className="w-4 h-4" /> {t.hero.primaryCta}
              </button>
              <button
                onClick={() => navigate('ai-chef')}
                className="px-7 py-3.5 rounded-full border border-[#A7B99A] font-bold hover:bg-[#A7B99A]/20 transition inline-flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-[#C98560]" /> {t.hero.secondaryCta}
              </button>
            </div>
          </div>
          <div className="lg:col-span-5 h-72 sm:h-96 lg:h-full relative">
            <img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80"
              alt="MISEVA Culinary Hero"
              className="w-full h-full object-cover"
            />
          </div>
        </section>

        {/* Featured Recipes */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl sm:text-3xl font-bold">{t.sections.featured}</h2>
            <button onClick={() => navigate('discover')} className="text-sm font-semibold text-[#C98560] hover:underline inline-flex items-center gap-1">
              {t.sections.viewAll} <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((r) => <RecipeCard key={r.id} recipe={r} showMatch />)}
          </div>
        </section>

        {/* Discover by Category */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl sm:text-3xl font-bold">{t.sections.byCategory}</h2>
            <button onClick={() => navigate('categories')} className="text-sm font-semibold text-[#C98560] hover:underline inline-flex items-center gap-1">
              {t.sections.viewAll} <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {Object.entries(CATEGORY_META).map(([cat, meta]) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  navigate('discover');
                }}
                className="group relative h-36 rounded-2xl overflow-hidden text-start"
              >
                <img src={meta.image} alt={cat} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#17251E]/90 via-[#17251E]/30 to-transparent" />
                <span className="absolute bottom-3 start-3 end-3 text-sm font-bold text-[#F3F0E5]">
                  {t.categories[cat] || cat}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Cook With What You Have CTA */}
        <section className="rounded-3xl bg-[#17251E] text-[#F3F0E5] p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold">{t.sections.cookWithWhat}</h2>
            <p className="text-[#A7B99A] text-sm sm:text-base">
              You currently have <strong>{inventory.length} ingredients</strong> saved in your kitchen. Let our smart matcher find the best recipes for you right now.
            </p>
          </div>
          <button
            onClick={() => navigate('ingredients')}
            className="shrink-0 px-7 py-3.5 rounded-full bg-[#C98560] text-white font-bold hover:bg-[#b57452] transition"
          >
            {t.sections.startMatching}
          </button>
        </section>

        {/* Beginner Friendly */}
        <section className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold">{t.sections.beginnerFriendly}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {beginner.map((r) => <RecipeCard key={r.id} recipe={r} />)}
          </div>
        </section>

        {/* Popular This Week */}
        <section className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold">{t.sections.popular}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {popular.map((r) => <RecipeCard key={r.id} recipe={r} />)}
          </div>
        </section>

        {/* Surprise Me */}
        <section className={`rounded-3xl border p-8 sm:p-12 text-center space-y-4 ${cardBg}`}>
          <Shuffle className="w-8 h-8 text-[#C98560] mx-auto" />
          <h2 className="text-2xl sm:text-3xl font-bold">{t.sections.surpriseMe}</h2>
          <p className={`max-w-lg mx-auto text-sm sm:text-base ${mutedText}`}>{t.slogan}</p>
          <button
            onClick={handleSurprise}
            className="px-8 py-3.5 rounded-full bg-[#17251E] text-[#F3F0E5] font-bold hover:bg-[#23372d] transition inline-flex items-center gap-2"
          >
            <Shuffle className="w-4 h-4" /> {t.sections.surpriseBtn}
          </button>
        </section>
      </div>
    );
  };

  // ========================================================================
  // PAGE 2: DISCOVER RECIPES
  // ========================================================================
  const DiscoverPage = () => {
    const [search, setSearch] = useState('');
    const [difficulty, setDifficulty] = useState('all');
    const [maxTime, setMaxTime] = useState(120);

    const filtered = useMemo(() => {
      return RECIPES.filter((r) => {
        const matchCat = selectedCategory === 'all' || r.category === selectedCategory;
        const matchDiff = difficulty === 'all' || r.difficulty === difficulty;
        const matchTime = r.prepTime + r.cookTime <= maxTime;
        const q = search.toLowerCase().trim();
        const matchQuery =
          !q ||
          r.name.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q) ||
          r.ingredients.some((i) => i.name.toLowerCase().includes(q));
        return matchCat && matchDiff && matchTime && matchQuery;
      });
    }, [search, difficulty, maxTime]);

    return (
      <div className="space-y-6 pb-16">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">{t.nav.discover}</h1>
          <p className={mutedText}>{t.slogan}</p>
        </div>

        <div className={`p-4 sm:p-5 rounded-2xl border grid sm:grid-cols-2 lg:grid-cols-4 gap-3 ${cardBg}`}>
          <div className="relative lg:col-span-2">
            <Search className="w-4 h-4 absolute top-1/2 -translate-y-1/2 start-3.5 text-[#A7B99A]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.labels.searchRecipes}
              className={`w-full ps-10 pe-4 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-[#A7B99A] ${isDark ? 'bg-[#111A15] border-[#283B30]' : 'bg-[#F3F0E5]/50 border-[#E5E0D0]'}`}
            />
          </div>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className={`px-3 py-2.5 rounded-xl border text-sm outline-none ${isDark ? 'bg-[#111A15] border-[#283B30]' : 'bg-[#F3F0E5]/50 border-[#E5E0D0]'}`}
          >
            <option value="all">{t.categories.all}</option>
            {Object.keys(CATEGORY_META).map((c) => <option key={c} value={c}>{t.categories[c] || c}</option>)}
          </select>
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className={`px-3 py-2.5 rounded-xl border text-sm outline-none ${isDark ? 'bg-[#111A15] border-[#283B30]' : 'bg-[#F3F0E5]/50 border-[#E5E0D0]'}`}
          >
            <option value="all">{t.difficulty.all}</option>
            <option value="Easy">{t.difficulty.Easy}</option>
            <option value="Medium">{t.difficulty.Medium}</option>
            <option value="Hard">{t.difficulty.Hard}</option>
          </select>
        </div>

        <div className="flex items-center justify-between text-xs font-medium">
          <span className={mutedText}>{filtered.length} recipes found</span>
          <div className="flex items-center gap-2">
            <span>Max time: {maxTime} {t.labels.min}</span>
            <input type="range" min={10} max={120} step={5} value={maxTime} onChange={(e) => setMaxTime(Number(e.target.value))} />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className={`p-12 rounded-2xl border text-center space-y-3 ${cardBg}`}>
            <p className={mutedText}>{t.labels.noResults}</p>
            <button
              onClick={() => {
                setSearch('');
                setSelectedCategory('all');
                setDifficulty('all');
                setMaxTime(120);
              }}
              className="px-5 py-2 rounded-full bg-[#17251E] text-[#F3F0E5] text-sm font-semibold"
            >
              {t.labels.resetFilters}
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((r) => <RecipeCard key={r.id} recipe={r} showMatch />)}
          </div>
        )}
      </div>
    );
  };

  // ========================================================================
  // PAGE 3: MY INGREDIENTS (SMART MATCHER)
  // ========================================================================
  const IngredientsPage = () => {
    const [activeCat, setActiveCat] = useState('Vegetables');
    const [customInput, setCustomInput] = useState('');

    const toggleIngredient = (name) => {
      const exists = inventory.some((i) => i.name.toLowerCase() === name.toLowerCase());
      if (exists) {
        setInventory((prev) => prev.filter((i) => i.name.toLowerCase() !== name.toLowerCase()));
      } else {
        setInventory((prev) => [...prev, { id: `inv-${Date.now()}-${name}`, name, qty: 1, unit: 'pcs', expires: '' }]);
      }
    };

    const addCustom = (e) => {
      e.preventDefault();
      const val = customInput.trim();
      if (!val) return;
      if (!inventory.some((i) => i.name.toLowerCase() === val.toLowerCase())) {
        setInventory((prev) => [...prev, { id: `inv-${Date.now()}`, name: val, qty: 1, unit: 'pcs', expires: '' }]);
      }
      setCustomInput('');
    };

    const matchedRecipes = useMemo(() => {
      return RECIPES.map((r) => ({ recipe: r, match: computeRecipeMatch(r, inventoryNames, excludedIngredients) }))
        .filter((item) => !item.match.hasExcluded)
        .sort((a, b) => b.match.essentialPct - a.match.essentialPct);
    }, [inventoryNames, excludedIngredients]);

    return (
      <div className="space-y-8 pb-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">{t.nav.ingredients}</h1>
            <p className={mutedText}>Select what you have in your kitchen to rank recipes by exact essential match.</p>
          </div>
          <button
            onClick={() => setInventory([])}
            className="text-xs font-semibold text-[#C98560] hover:underline"
          >
            {t.labels.clearAll}
          </button>
        </div>

        {/* Selected inventory pills */}
        <div className={`p-5 rounded-2xl border space-y-3 ${cardBg}`}>
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm">{t.labels.haveIt} ({inventory.length})</h3>
            <span className="text-xs text-[#A7B99A] font-medium">{t.labels.saveInventory}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {inventory.map((item) => (
              <span
                key={item.id}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#17251E] text-[#F3F0E5]"
              >
                {item.name}
                <button onClick={() => toggleIngredient(item.name)} aria-label={`Remove ${item.name}`}>
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
          <form onSubmit={addCustom} className="flex gap-2 pt-2">
            <input
              type="text"
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              placeholder={t.labels.addCustom}
              className={`flex-1 px-4 py-2 rounded-xl border text-sm outline-none ${isDark ? 'bg-[#111A15] border-[#283B30]' : 'bg-[#F3F0E5]/50 border-[#E5E0D0]'}`}
            />
            <button type="submit" className="px-4 py-2 rounded-xl bg-[#A7B99A] text-[#17251E] text-sm font-bold">
              <Plus className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Category Browser */}
        <div className="space-y-4">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {INGREDIENT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCat(cat)}
                className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold transition ${
                  activeCat === cat ? 'bg-[#17251E] text-[#F3F0E5]' : 'border border-[#A7B99A]/40 hover:bg-[#A7B99A]/20'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className={`p-5 rounded-2xl border flex flex-wrap gap-2 ${cardBg}`}>
            {(INGREDIENT_CATALOG[activeCat] || []).map((ing) => {
              const selected = inventory.some((i) => i.name.toLowerCase() === ing.toLowerCase());
              return (
                <button
                  key={ing}
                  onClick={() => toggleIngredient(ing)}
                  className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition ${
                    selected
                      ? 'bg-[#C98560] text-white border-[#C98560]'
                      : 'border-[#A7B99A]/40 hover:bg-[#A7B99A]/20'
                  }`}
                >
                  {selected ? '✓ ' : '+ '}
                  {ing}
                </button>
              );
            })}
          </div>
        </div>

        {/* Matched Recipes */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">{t.labels.findRecipes} ({matchedRecipes.length})</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {matchedRecipes.map(({ recipe }) => (
              <RecipeCard key={recipe.id} recipe={recipe} showMatch />
            ))}
          </div>
        </div>
      </div>
    );
  };

  // ========================================================================
  // PAGE 4: AI CHEF
  // ========================================================================
  const AiChefPage = () => {
    const [input, setInput] = useState('');
    const endRef = useRef(null);

    useEffect(() => {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [aiMessages, aiLoading]);

    const handleSubmit = (e) => {
      e.preventDefault();
      if (!input.trim() || aiLoading) return;
      const msg = input;
      setInput('');
      sendAiMessage(msg);
    };

    const quickPrompts = [
      'I have eggs, milk, and flour. What can I make?',
      'Suggest a quick dessert without an oven.',
      "I don't have butter. What can I use?",
      'Give me an easy recipe for beginners.',
    ];

    return (
      <div className="max-w-4xl mx-auto space-y-6 pb-16">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Sparkles className="w-7 h-7 text-[#C98560]" /> {t.nav.aiChef}
          </h1>
          <p className={`text-sm ${mutedText}`}>
            Context-aware culinary assistant synced with your {inventory.length} kitchen ingredients.
          </p>
        </div>

        <div className={`rounded-3xl border overflow-hidden flex flex-col h-[560px] ${cardBg}`}>
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {aiMessages.map((m, idx) => (
              <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                    m.role === 'user'
                      ? 'bg-[#17251E] text-[#F3F0E5]'
                      : isDark
                      ? 'bg-[#111A15] border border-[#283B30]'
                      : 'bg-[#F3F0E5]'
                  }`}
                >
                  {m.source && (
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#C98560] mb-1">
                      {m.source}
                    </div>
                  )}
                  {m.text}
                </div>
              </div>
            ))}
            {aiLoading && (
              <div className="flex justify-start">
                <div className={`px-4 py-3 rounded-2xl text-xs font-medium ${mutedText}`}>
                  Thinking...
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <div className={`p-3 border-t flex gap-2 overflow-x-auto ${isDark ? 'border-[#283B30]' : 'border-[#E5E0D0]'}`}>
            {quickPrompts.map((qp) => (
              <button
                key={qp}
                onClick={() => sendAiMessage(qp)}
                className="shrink-0 text-xs px-3 py-1.5 rounded-full border border-[#A7B99A]/50 hover:bg-[#A7B99A]/20"
              >
                {qp}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className={`p-4 border-t flex gap-2 ${isDark ? 'border-[#283B30]' : 'border-[#E5E0D0]'}`}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask AI Chef about recipes, swaps, or steps..."
              className={`flex-1 px-4 py-2.5 rounded-xl border text-sm outline-none ${isDark ? 'bg-[#111A15] border-[#283B30]' : 'bg-[#F3F0E5]/60 border-[#E5E0D0]'}`}
            />
            <button
              type="submit"
              disabled={aiLoading}
              className="px-5 py-2.5 rounded-xl bg-[#17251E] text-[#F3F0E5] font-bold hover:bg-[#23372d] disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    );
  };

  // ========================================================================
  // PAGE 5: CATEGORIES
  // ========================================================================
  const CategoriesPage = () => (
    <div className="space-y-8 pb-16">
      <h1 className="text-3xl font-bold">{t.nav.categories}</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.entries(CATEGORY_META).map(([cat, meta]) => {
          const count = RECIPES.filter((r) => r.category === cat).length;
          return (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                navigate('discover');
              }}
              className={`group rounded-2xl overflow-hidden border text-start transition hover:-translate-y-1 hover:shadow-xl ${cardBg}`}
            >
              <div className="h-48 overflow-hidden relative">
                <img src={meta.image} alt={cat} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <span className="absolute top-3 end-3 px-2.5 py-1 rounded-full text-xs font-bold bg-[#17251E]/85 text-[#F3F0E5]">
                  {count} recipes
                </span>
              </div>
              <div className="p-5">
                <h3 className="text-xl font-bold mb-1">{t.categories[cat] || cat}</h3>
                <p className={`text-sm ${mutedText}`}>{meta.desc}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );

  // ========================================================================
  // PAGE 6: RECIPE DETAILS
  // ========================================================================
  const RecipeDetailsPage = () => {
    const [servings, setServings] = useState(activeRecipe.servings);
    const ratio = servings / activeRecipe.servings;
    const isFav = favorites.includes(activeRecipe.id);
    const invSet = new Set(inventoryNames.map((n) => n.toLowerCase()));

    useEffect(() => {
      setServings(activeRecipe.servings);
    }, [activeRecipe.id, activeRecipe.servings]);

    return (
      <div className="space-y-10 pb-16">
        <button onClick={() => navigate('discover')} className="inline-flex items-center gap-2 text-sm font-semibold text-[#C98560] hover:underline">
          <ArrowLeft className="w-4 h-4" /> Back to Discover
        </button>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 rounded-3xl overflow-hidden border border-[#A7B99A]/30">
            <img src={activeRecipe.image} alt={activeRecipe.name} className="w-full h-80 sm:h-[440px] object-cover" />
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#17251E] text-[#F3F0E5]">
                {t.categories[activeRecipe.category] || activeRecipe.category}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#A7B99A]/30">
                {t.difficulty[activeRecipe.difficulty]}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight">{activeRecipe.name}</h1>
            <p className={`text-base leading-relaxed ${mutedText}`}>{activeRecipe.description}</p>

            <div className={`grid grid-cols-3 gap-3 p-4 rounded-2xl border text-center ${cardBg}`}>
              <div>
                <p className={`text-xs ${mutedText}`}>{t.labels.prep}</p>
                <p className="font-bold">{activeRecipe.prepTime} {t.labels.min}</p>
              </div>
              <div>
                <p className={`text-xs ${mutedText}`}>{t.labels.cook}</p>
                <p className="font-bold">{activeRecipe.cookTime} {t.labels.min}</p>
              </div>
              <div>
                <p className={`text-xs ${mutedText}`}>{t.labels.total}</p>
                <p className="font-bold">{activeRecipe.prepTime + activeRecipe.cookTime} {t.labels.min}</p>
              </div>
            </div>

            {/* Portion Calculator */}
            <div className={`p-4 rounded-2xl border flex items-center justify-between ${cardBg}`}>
              <span className="font-bold text-sm">{t.labels.servings}</span>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setServings((s) => Math.max(1, s - 1))}
                  className="w-8 h-8 rounded-full border border-[#A7B99A] flex items-center justify-center"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-bold text-lg w-6 text-center">{servings}</span>
                <button
                  onClick={() => setServings((s) => s + 1)}
                  className="w-8 h-8 rounded-full border border-[#A7B99A] flex items-center justify-center"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => navigate('cooking-mode')}
                className="flex-1 px-6 py-3.5 rounded-full bg-[#17251E] text-[#F3F0E5] font-bold hover:bg-[#23372d] inline-flex items-center justify-center gap-2"
              >
                <Play className="w-4 h-4" /> {t.labels.startCooking}
              </button>
              <button
                onClick={() => toggleFavorite(activeRecipe.id)}
                className={`px-5 py-3.5 rounded-full border font-bold inline-flex items-center gap-2 ${
                  isFav ? 'bg-[#C98560] text-white border-[#C98560]' : 'border-[#A7B99A]'
                }`}
              >
                <Heart className="w-4 h-4" fill={isFav ? 'currentColor' : 'none'} /> {isFav ? t.labels.saved : t.labels.addToFav}
              </button>
              <button
                onClick={() => setBeginnerMode((b) => !b)}
                className={`px-5 py-3.5 rounded-full border text-sm font-bold ${
                  beginnerMode ? 'bg-[#A7B99A] text-[#17251E] border-[#A7B99A]' : 'border-[#A7B99A]/50'
                }`}
              >
                {t.labels.beginnerMode}: {beginnerMode ? 'ON' : 'OFF'}
              </button>
            </div>
          </div>
        </div>

        {/* Ingredients & Instructions */}
        <div className="grid lg:grid-cols-12 gap-8">
          <div className={`lg:col-span-5 p-6 rounded-2xl border space-y-4 ${cardBg}`}>
            <h2 className="text-xl font-bold">{t.labels.ingredients}</h2>
            <ul className="space-y-3">
              {activeRecipe.ingredients.map((ing) => {
                const have = invSet.has(ing.name.toLowerCase());
                const subs = SUBSTITUTIONS[ing.name];
                return (
                  <li key={ing.name} className="pb-3 border-b border-[#A7B99A]/20 last:border-0">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-semibold">
                        {formatAmount(ing.amount * ratio)} {ing.unit} {ing.name}
                      </span>
                      <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${have ? 'bg-[#A7B99A]/30' : 'bg-[#C98560]/15 text-[#C98560]'}`}>
                        {have ? t.labels.haveIt : t.labels.missing}
                      </span>
                    </div>
                    {!have && subs && (
                      <p className={`text-xs mt-1 ${mutedText}`}>
                        <strong>Swap:</strong> {subs[0].alt} ({subs[0].ratio})
                      </p>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className={`lg:col-span-7 p-6 rounded-2xl border space-y-5 ${cardBg}`}>
            <h2 className="text-xl font-bold">{t.labels.instructions}</h2>
            <ol className="space-y-4">
              {activeRecipe.steps.map((step, idx) => (
                <li key={idx} className="flex gap-4">
                  <span className="w-8 h-8 rounded-full bg-[#17251E] text-[#F3F0E5] font-bold text-sm flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <div className="space-y-2 flex-1">
                    <p className="text-sm leading-relaxed">{step.text}</p>
                    {beginnerMode && step.beginnerTip && (
                      <div className="p-3 rounded-xl bg-[#A7B99A]/15 text-xs">
                        <strong>Beginner Tip:</strong> {step.beginnerTip}
                      </div>
                    )}
                    {step.timerSec > 0 && (
                      <button
                        onClick={() => addTimer(`${activeRecipe.name} - Step ${idx + 1}`, step.timerSec)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C98560] hover:underline"
                      >
                        <Timer className="w-3.5 h-3.5" /> Start {formatTimer(step.timerSec)} Timer
                      </button>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Nutrition */}
        <div className={`p-6 rounded-2xl border space-y-4 ${cardBg}`}>
          <h2 className="text-xl font-bold">{t.labels.perServing} — Nutrition</h2>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 text-center">
            {[
              { label: t.labels.calories, val: `${activeRecipe.nutrition.calories}` },
              { label: t.labels.protein, val: `${activeRecipe.nutrition.protein}g` },
              { label: t.labels.carbs, val: `${activeRecipe.nutrition.carbs}g` },
              { label: t.labels.fat, val: `${activeRecipe.nutrition.fat}g` },
              { label: t.labels.fiber, val: `${activeRecipe.nutrition.fiber}g` },
            ].map((n) => (
              <div key={n.label} className={`p-3 rounded-xl ${isDark ? 'bg-[#111A15]' : 'bg-[#F3F0E5]'}`}>
                <p className={`text-xs ${mutedText}`}>{n.label}</p>
                <p className="text-xl font-extrabold">{n.val}</p>
              </div>
            ))}
          </div>
          <p className={`text-xs ${mutedText}`}>{t.labels.estimatedNotice}</p>
        </div>
      </div>
    );
  };

  // ========================================================================
  // PAGE 7: COOKING MODE
  // ========================================================================
  const CookingModePage = () => {
    const [stepIdx, setStepIdx] = useState(0);
    const total = activeRecipe.steps.length;
    const step = activeRecipe.steps[stepIdx] || activeRecipe.steps[0];
    const progress = ((stepIdx + 1) / total) * 100;

    return (
      <div className="max-w-3xl mx-auto py-8 space-y-8 pb-24">
        <div className="flex items-center justify-between">
          <button onClick={() => navigate('recipe-details')} className="inline-flex items-center gap-2 text-sm font-semibold text-[#C98560]">
            <ArrowLeft className="w-4 h-4" /> Exit Cooking Mode
          </button>
          <span className="text-xs font-bold uppercase tracking-widest text-[#A7B99A]">
            {t.labels.step} {stepIdx + 1} {t.labels.of} {total}
          </span>
        </div>

        <div className="h-2 rounded-full bg-[#A7B99A]/25 overflow-hidden">
          <div className="h-full bg-[#C98560] transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>

        <div className={`p-8 sm:p-12 rounded-3xl border space-y-6 ${cardBg}`}>
          <h2 className="text-xl font-bold text-[#A7B99A]">{activeRecipe.name}</h2>
          <p className="text-2xl sm:text-3xl font-bold leading-snug">{step.text}</p>
          {step.beginnerTip && (
            <div className="p-4 rounded-2xl bg-[#A7B99A]/15 text-sm">
              <strong>Tip:</strong> {step.beginnerTip}
            </div>
          )}
          {step.timerSec > 0 && (
            <button
              onClick={() => addTimer(`Step ${stepIdx + 1}`, step.timerSec)}
              className="px-6 py-3 rounded-full bg-[#C98560] text-white font-bold inline-flex items-center gap-2"
            >
              <Timer className="w-4 h-4" /> Start Timer ({formatTimer(step.timerSec)})
            </button>
          )}
        </div>

        <div className="flex items-center justify-between gap-4">
          <button
            disabled={stepIdx === 0}
            onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
            className="px-6 py-3.5 rounded-full border border-[#A7B99A] font-bold disabled:opacity-40 inline-flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" /> {t.labels.prevStep}
          </button>
          {stepIdx < total - 1 ? (
            <button
              onClick={() => setStepIdx((i) => Math.min(total - 1, i + 1))}
              className="px-8 py-3.5 rounded-full bg-[#17251E] text-[#F3F0E5] font-bold inline-flex items-center gap-2"
            >
              {t.labels.nextStep} <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={() => {
                showToast('Dish complete! Enjoy your meal.');
                navigate('recipe-details');
              }}
              className="px-8 py-3.5 rounded-full bg-[#A7B99A] text-[#17251E] font-bold inline-flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" /> {t.labels.finishCooking}
            </button>
          )}
        </div>
      </div>
    );
  };

  // ========================================================================
  // PAGE 8: FAVORITES
  // ========================================================================
  const FavoritesPage = () => {
    const favRecipes = RECIPES.filter((r) => favorites.includes(r.id));
    return (
      <div className="space-y-8 pb-16">
        <h1 className="text-3xl font-bold">{t.nav.favorites} ({favRecipes.length})</h1>
        {favRecipes.length === 0 ? (
          <div className={`p-12 rounded-2xl border text-center space-y-3 ${cardBg}`}>
            <p className={mutedText}>You haven&apos;t saved any recipes yet.</p>
            <button onClick={() => navigate('discover')} className="px-6 py-2.5 rounded-full bg-[#17251E] text-[#F3F0E5] text-sm font-bold">
              Explore Recipes
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {favRecipes.map((r) => <RecipeCard key={r.id} recipe={r} />)}
          </div>
        )}
      </div>
    );
  };

  // ========================================================================
  // PAGE 9: MY KITCHEN (VIRTUAL INVENTORY)
  // ========================================================================
  const KitchenPage = () => {
    const [name, setName] = useState('');
    const [qty, setQty] = useState('1');
    const [unit, setUnit] = useState('pcs');
    const [expires, setExpires] = useState('');

    const handleAdd = (e) => {
      e.preventDefault();
      if (!name.trim()) return;
      setInventory((prev) => [
        ...prev,
        { id: `inv-${Date.now()}`, name: name.trim(), qty: Number(qty) || 1, unit, expires },
      ]);
      setName('');
      setQty('1');
      setExpires('');
    };

    return (
      <div className="space-y-8 pb-16">
        <h1 className="text-3xl font-bold">{t.nav.kitchen}</h1>
        <form onSubmit={handleAdd} className={`p-5 rounded-2xl border grid sm:grid-cols-5 gap-3 ${cardBg}`}>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ingredient name"
            className={`sm:col-span-2 px-3 py-2 rounded-xl border text-sm ${isDark ? 'bg-[#111A15] border-[#283B30]' : 'bg-[#F3F0E5]/50 border-[#E5E0D0]'}`}
          />
          <input
            type="number"
            value={qty}
            onChange={(e) => setQty(e.target.value)}
            className={`px-3 py-2 rounded-xl border text-sm ${isDark ? 'bg-[#111A15] border-[#283B30]' : 'bg-[#F3F0E5]/50 border-[#E5E0D0]'}`}
          />
          <input
            type="date"
            value={expires}
            onChange={(e) => setExpires(e.target.value)}
            className={`px-3 py-2 rounded-xl border text-sm ${isDark ? 'bg-[#111A15] border-[#283B30]' : 'bg-[#F3F0E5]/50 border-[#E5E0D0]'}`}
          />
          <button type="submit" className="px-4 py-2 rounded-xl bg-[#17251E] text-[#F3F0E5] font-bold text-sm">
            {t.labels.addItem}
          </button>
        </form>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {inventory.map((item) => (
            <div key={item.id} className={`p-4 rounded-2xl border flex items-center justify-between ${cardBg}`}>
              <div>
                <p className="font-bold">{item.name}</p>
                <p className={`text-xs ${mutedText}`}>
                  {item.qty} {item.unit} {item.expires ? `• ${t.labels.expires}: ${item.expires}` : ''}
                </p>
              </div>
              <button
                onClick={() => setInventory((prev) => prev.filter((x) => x.id !== item.id))}
                className="p-2 text-[#C98560]"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // ========================================================================
  // PAGE 10: PROFILE & SETTINGS
  // ========================================================================
  const ProfilePage = () => (
    <div className="max-w-2xl mx-auto space-y-6 pb-16">
      <h1 className="text-3xl font-bold">{t.nav.profile}</h1>
      <div className={`p-6 rounded-2xl border space-y-5 ${cardBg}`}>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-[#17251E] text-[#F3F0E5] flex items-center justify-center text-2xl font-bold">
            {profile.name?.[0] || 'G'}
          </div>
          <div>
            <p className="font-bold text-xl">{profile.name}</p>
            <p className={`text-sm ${mutedText}`}>{profile.level} Cook</p>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-[#A7B99A]/25">
          <button
            onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
            className="p-3 rounded-xl border border-[#A7B99A]/50 font-semibold text-sm flex items-center justify-between"
          >
            <span>{t.labels.language}</span>
            <span>{lang === 'en' ? 'English' : 'العربية'}</span>
          </button>
          <button
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            className="p-3 rounded-xl border border-[#A7B99A]/50 font-semibold text-sm flex items-center justify-between"
          >
            <span>{t.labels.theme}</span>
            <span>{isDark ? t.labels.darkMode : t.labels.lightMode}</span>
          </button>
        </div>
      </div>
    </div>
  );

  // ========================================================================
  // PAGE 12: ABOUT US (/about) — MISEVA & NIGHTWING INC. CORPORATE IDENTITY
  // ========================================================================
  const AboutPage = () => {
    const ab = t.about;
    return (
      <div className="space-y-0 pb-16">
        {/* Top MISEVA Editorial Intro */}
        <section className={`rounded-t-3xl border border-b-0 p-8 sm:p-12 lg:p-16 space-y-6 ${cardBg}`}>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-[0.2em] uppercase bg-[#17251E] text-[#F3F0E5]">
            <Sparkles className="w-3.5 h-3.5 text-[#C98560]" /> {ab.badge}
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] max-w-4xl">
            {ab.mainHeading}
          </h1>
          <p className={`text-base sm:text-lg leading-relaxed max-w-3xl ${mutedText}`}>
            {ab.intro}
          </p>
        </section>

        {/* Smooth Visual Transition into NIGHTWING INC. Corporate Identity */}
        <div className="h-12 bg-gradient-to-b from-[#17251E] via-[#0B1218] to-[#070A0F]" />

        {/* NIGHTWING INC. Cinematic Corporate Showcase */}
        <section className="rounded-b-3xl bg-[#070A0F] text-[#C4CCD8] border border-[#132136] overflow-hidden relative">
          {/* Subtle midnight blue & silver ambient glow */}
          <div className="pointer-events-none absolute -top-24 -end-24 w-96 h-96 rounded-full bg-[#132136]/50 blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 start-0 w-80 h-80 rounded-full bg-[#132136]/30 blur-3xl" />

          <div className="relative z-10 p-8 sm:p-12 lg:p-16 space-y-16">
            {/* Company Overview */}
            <div className="grid lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-5">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#C4CCD8]/70">
                  <Building2 className="w-4 h-4 text-[#C4CCD8]" /> {t.parent}
                </span>
                <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
                  {ab.companyHeading}
                </h2>
                <p className="text-[#C4CCD8]/85 text-base leading-relaxed max-w-2xl">
                  {ab.companyText}
                </p>
              </div>
              <div className="lg:col-span-5">
                <div className="p-6 sm:p-8 rounded-2xl bg-[#11151D] border border-[#132136] space-y-4">
                  <NightwingLogoPlaceholder />
                  <p className="text-xs text-[#C4CCD8]/60 leading-relaxed border-t border-[#132136] pt-3">
                    {ab.placeholderNotice}
                  </p>
                </div>
              </div>
            </div>

            {/* Vision & Mission */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-7 rounded-2xl bg-[#11151D] border border-[#132136] space-y-3 hover:border-[#C4CCD8]/30 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-[#132136] flex items-center justify-center text-[#C4CCD8]">
                  <Eye className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-white tracking-wide">{ab.visionHeading}</h3>
                <p className="text-sm text-[#C4CCD8]/80 leading-relaxed">{ab.visionText}</p>
              </div>
              <div className="p-7 rounded-2xl bg-[#11151D] border border-[#132136] space-y-3 hover:border-[#C4CCD8]/30 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-[#132136] flex items-center justify-center text-[#C4CCD8]">
                  <Target className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-white tracking-wide">{ab.missionHeading}</h3>
                <p className="text-sm text-[#C4CCD8]/80 leading-relaxed">{ab.missionText}</p>
              </div>
            </div>

            {/* Our Products — MISEVA Product Card */}
            <div className="space-y-6">
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-[0.12em] uppercase">
                {ab.productsHeading}
              </h2>
              <div className="rounded-3xl bg-[#17251E] border border-[#A7B99A]/30 p-6 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
                <div className="space-y-3 max-w-xl">
                  <MisevaLogo variant="horizontal" theme="dark" />
                  <p className="text-sm font-semibold text-[#A7B99A] tracking-wide">{t.tagline}</p>
                  <p className="text-sm text-[#F3F0E5]/85 leading-relaxed">{ab.productDesc}</p>
                </div>
                <button
                  onClick={() => navigate('home')}
                  className="shrink-0 px-7 py-3.5 rounded-full bg-[#C98560] text-white font-bold hover:bg-[#b57452] transition shadow-lg inline-flex items-center gap-2"
                >
                  {ab.exploreBtn} <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Founder Section (Editable Placeholder — No Invented Personal Data) */}
            <div className="space-y-6">
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-[0.12em] uppercase">
                {ab.founderHeading}
              </h2>
              <div className="p-6 sm:p-8 rounded-2xl bg-[#11151D] border border-[#132136] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div className="flex items-center gap-5">
                  <div className="w-16 h-16 rounded-2xl bg-[#132136] border border-[#C4CCD8]/25 flex items-center justify-center shrink-0">
                    <User className="w-7 h-7 text-[#C4CCD8]/70" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#C4CCD8]/70">
                      {ab.founderRole}
                    </span>
                    <p className="text-lg font-bold text-white">{ab.founderPlaceholderName}</p>
                    <p className="text-xs text-[#C4CCD8]/65 max-w-md">{ab.founderPlaceholderBio}</p>
                  </div>
                </div>
                <a
                  href={NIGHTWING_LINKS.founderInstagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 px-6 py-3 rounded-full bg-[#132136] border border-[#C4CCD8]/30 text-white text-sm font-semibold hover:bg-[#1c2f4d] transition inline-flex items-center gap-2"
                >
                  <Instagram className="w-4 h-4" /> {ab.followFounder} <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                </a>
              </div>
            </div>

            {/* Connect with NIGHTWING INC. */}
            <div className="space-y-6 pt-4 border-t border-[#132136]">
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-[0.12em] uppercase">
                {ab.connectHeading}
              </h2>
              <div className="grid sm:grid-cols-3 gap-4">
                <a
                  href={NIGHTWING_LINKS.companyInstagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-5 rounded-2xl bg-[#11151D] border border-[#132136] hover:border-[#C4CCD8]/40 transition flex items-center justify-between gap-3 group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#132136] flex items-center justify-center text-[#C4CCD8] group-hover:text-white">
                      <Instagram className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-semibold text-white">{ab.officialIg}</span>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[#C4CCD8]/60 group-hover:text-white" />
                </a>

                <a
                  href={NIGHTWING_LINKS.whatsappChannel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-5 rounded-2xl bg-[#11151D] border border-[#132136] hover:border-[#C4CCD8]/40 transition flex items-center justify-between gap-3 group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#132136] flex items-center justify-center text-[#C4CCD8] group-hover:text-white">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-semibold text-white">{ab.officialWa}</span>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[#C4CCD8]/60 group-hover:text-white" />
                </a>

                <a
                  href={NIGHTWING_LINKS.founderInstagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-5 rounded-2xl bg-[#11151D] border border-[#132136] hover:border-[#C4CCD8]/40 transition flex items-center justify-between gap-3 group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#132136] flex items-center justify-center text-[#C4CCD8] group-hover:text-white">
                      <Instagram className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-semibold text-white">{ab.founderIg}</span>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[#C4CCD8]/60 group-hover:text-white" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  };

  // ========================================================================
  // RENDER ACTIVE PAGE
  // ========================================================================
  const renderPage = () => {
    switch (page) {
      case 'home': return <HomePage />;
      case 'discover': return <DiscoverPage />;
      case 'ingredients': return <IngredientsPage />;
      case 'ai-chef': return <AiChefPage />;
      case 'categories': return <CategoriesPage />;
      case 'recipe-details': return <RecipeDetailsPage />;
      case 'cooking-mode': return <CookingModePage />;
      case 'favorites': return <FavoritesPage />;
      case 'kitchen': return <KitchenPage />;
      case 'profile': return <ProfilePage />;
      case 'about': return <AboutPage />;
      default: return <HomePage />;
    }
  };

  return (
    <div
      dir={isRTL ? 'rtl' : 'ltr'}
      style={{ fontFamily: isRTL ? "'IBM Plex Sans Arabic', sans-serif" : "'DM Sans', 'Manrope', sans-serif" }}
      className={`min-h-screen flex flex-col transition-colors duration-300 ${surfaceBg}`}
    >
      {/* Desktop Top Navigation */}
      <header className={`sticky top-0 z-40 backdrop-blur-md border-b ${navBg}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <button onClick={() => navigate('home')} className="shrink-0">
            <MisevaLogo variant="horizontal" theme={theme} />
          </button>

          <nav className="hidden lg:flex items-center gap-1 text-sm font-semibold">
            {[
              { id: 'home', label: t.nav.home },
              { id: 'discover', label: t.nav.discover },
              { id: 'ingredients', label: t.nav.ingredients },
              { id: 'ai-chef', label: t.nav.aiChef },
              { id: 'favorites', label: t.nav.favorites },
              { id: 'kitchen', label: t.nav.kitchen },
              { id: 'about', label: t.nav.about },
              { id: 'profile', label: t.nav.profile },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`px-3 py-2 rounded-full transition-colors ${
                  page === item.id ? 'bg-[#17251E] text-[#F3F0E5]' : 'hover:bg-[#A7B99A]/20'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setTimerDrawerOpen((o) => !o)}
              className="relative p-2 rounded-full border border-[#A7B99A]/50 hover:bg-[#A7B99A]/20"
              aria-label="Cooking Timers"
            >
              <Timer className="w-4 h-4" />
              {timers.length > 0 && (
                <span className="absolute -top-1 -end-1 w-4 h-4 rounded-full bg-[#C98560] text-white text-[10px] font-bold flex items-center justify-center">
                  {timers.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              className="px-2.5 py-1.5 rounded-full border border-[#A7B99A]/50 text-xs font-bold hover:bg-[#A7B99A]/20"
            >
              {lang === 'en' ? 'عربي' : 'EN'}
            </button>
            <button
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              className="p-2 rounded-full border border-[#A7B99A]/50 hover:bg-[#A7B99A]/20"
              aria-label="Toggle Theme"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8">
        {renderPage()}
      </main>

      {/* Footer */}
      {page !== 'cooking-mode' && (
        <footer className="bg-[#17251E] text-[#F3F0E5] mt-auto pb-20 lg:pb-8 pt-12 border-t border-[#283B30]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              <div className="md:col-span-5 flex flex-col items-start gap-2.5">
                <MisevaLogo variant="horizontal" theme="dark" />
                <p className="text-sm text-[#A7B99A]">{t.tagline}</p>
                <p className="text-[11px] tracking-[0.22em] text-[#F3F0E5]/60 uppercase">{t.parent}</p>
              </div>

              <div className="md:col-span-3 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-[#A7B99A]">
                  {t.about.footerNav}
                </h4>
                <ul className="space-y-2 text-sm text-[#F3F0E5]/80">
                  <li><button onClick={() => navigate('home')} className="hover:text-[#C98560] transition">{t.nav.home}</button></li>
                  <li><button onClick={() => navigate('discover')} className="hover:text-[#C98560] transition">{t.about.discoverRecipes}</button></li>
                  <li><button onClick={() => navigate('ai-chef')} className="hover:text-[#C98560] transition">{t.nav.aiChef}</button></li>
                  <li><button onClick={() => navigate('favorites')} className="hover:text-[#C98560] transition">{t.nav.favorites}</button></li>
                  <li><button onClick={() => navigate('about')} className="hover:text-[#C98560] transition">{t.nav.about}</button></li>
                </ul>
              </div>

              <div className="md:col-span-4 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-[#C4CCD8]">
                  {t.about.footerCompany}
                </h4>
                <ul className="space-y-2 text-sm text-[#F3F0E5]/80">
                  <li>
                    <button onClick={() => navigate('about')} className="hover:text-[#C4CCD8] transition">
                      {t.about.nightwingLink}
                    </button>
                  </li>
                  <li>
                    <a href={NIGHTWING_LINKS.founderInstagram} target="_blank" rel="noopener noreferrer" className="hover:text-[#C4CCD8] transition inline-flex items-center gap-1.5">
                      {t.about.founderLink} <ExternalLink className="w-3 h-3 opacity-60" />
                    </a>
                  </li>
                  <li>
                    <a href={NIGHTWING_LINKS.companyInstagram} target="_blank" rel="noopener noreferrer" className="hover:text-[#C4CCD8] transition inline-flex items-center gap-1.5">
                      {t.about.officialIg} <ExternalLink className="w-3 h-3 opacity-60" />
                    </a>
                  </li>
                  <li>
                    <a href={NIGHTWING_LINKS.whatsappChannel} target="_blank" rel="noopener noreferrer" className="hover:text-[#C4CCD8] transition inline-flex items-center gap-1.5">
                      {t.about.whatsappLink} <ExternalLink className="w-3 h-3 opacity-60" />
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="pt-6 border-t border-[#283B30] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#F3F0E5]/55">
              <p>{t.about.copyright}</p>
              <p className="tracking-[0.18em] uppercase">{t.parent}</p>
            </div>
          </div>
        </footer>
      )}

      {/* Mobile Bottom Navigation */}
      <nav className={`lg:hidden fixed bottom-0 start-0 end-0 z-40 border-t backdrop-blur-md ${navBg}`}>
        <div className="grid grid-cols-6 h-16">
          {[
            { id: 'home', icon: Home, label: t.nav.home },
            { id: 'discover', icon: Compass, label: t.nav.discover },
            { id: 'ingredients', icon: ShoppingBasket, label: 'Items' },
            { id: 'ai-chef', icon: Sparkles, label: 'AI Chef' },
            { id: 'favorites', icon: Heart, label: t.nav.favorites },
            { id: 'about', icon: Info, label: t.nav.about },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => navigate(item.id)}
              className={`flex flex-col items-center justify-center gap-1 text-[10px] font-semibold ${
                page === item.id ? 'text-[#C98560]' : mutedText
              }`}
            >
              <item.icon className="w-4 h-4" />
              <span className="truncate max-w-full px-0.5">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* Floating Multi-Timer Drawer */}
      {timerDrawerOpen && (
        <div className={`fixed bottom-20 lg:bottom-6 end-4 sm:end-6 z-50 w-80 rounded-2xl border shadow-2xl p-4 space-y-3 ${cardBg}`}>
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm flex items-center gap-2"><Timer className="w-4 h-4 text-[#C98560]" /> {t.labels.timers}</h3>
            <button onClick={() => setTimerDrawerOpen(false)}><X className="w-4 h-4" /></button>
          </div>
          {timers.length === 0 ? (
            <p className={`text-xs ${mutedText}`}>No active timers. Add a quick timer below or inside any recipe step.</p>
          ) : (
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {timers.map((tm) => (
                <div key={tm.id} className={`p-3 rounded-xl flex items-center justify-between ${isDark ? 'bg-[#111A15]' : 'bg-[#F3F0E5]'}`}>
                  <div>
                    <p className="text-xs font-semibold truncate max-w-[140px]">{tm.label}</p>
                    <p className={`font-mono font-bold text-lg ${tm.completed ? 'text-[#C98560]' : ''}`}>{formatTimer(tm.remaining)}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <button onClick={() => toggleTimer(tm.id)} className="p-1.5 rounded-lg bg-[#17251E] text-white">
                      {tm.running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    </button>
                    <button onClick={() => resetTimer(tm.id)} className="p-1.5 rounded-lg border border-[#A7B99A]/50">
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                    <button onClick={() => removeTimer(tm.id)} className="p-1.5 rounded-lg text-[#C98560]">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
          <div className="flex gap-2 pt-2 border-t border-[#E2DCC8]/40">
            {[1, 5, 10].map((m) => (
              <button
                key={m}
                onClick={() => addTimer(`${m} min Quick Timer`, m * 60)}
                className="flex-1 py-1.5 rounded-lg bg-[#A7B99A]/25 text-xs font-bold hover:bg-[#A7B99A]/40"
              >
                +{m}m
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-20 start-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-[#17251E] text-[#F3F0E5] text-sm font-semibold shadow-xl border border-[#A7B99A]/30 animate-bounce">
          {toast}
        </div>
      )}
    </div>
  );
}