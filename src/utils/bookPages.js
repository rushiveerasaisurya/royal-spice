const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];

export function toRoman(index) {
  return ROMAN_NUMERALS[index] || String(index + 1);
}

/**
 * Builds the flat ordered list of book pages (for mobile single-page 3D flipbook
 * and chapter navigation) and pairs them into physical double-sided 3D leaves
 * (for the desktop 2-page open book spread).
 */
export function buildBookStructure(restaurant, categories) {
  const pages = [
    {
      id: 'cover',
      type: 'cover',
      navLabel: 'Cover',
      pageNumber: 0,
      restaurant,
    },
    {
      id: 'welcome',
      type: 'welcome',
      navLabel: 'Welcome',
      pageNumber: 1,
      restaurant,
      categories,
    },
  ];

  categories.forEach((category, idx) => {
    pages.push({
      id: `cat-${category.id}`,
      type: 'category',
      navLabel: category.name,
      chapterLabel: `Chapter ${toRoman(idx)}`,
      pageNumber: pages.length,
      category,
    });
  });

  pages.push({
    id: 'contact',
    type: 'contact',
    navLabel: 'Visit & Contact',
    chapterLabel: 'Hospitality',
    pageNumber: pages.length,
    restaurant,
  });

  pages.push({
    id: 'backcover',
    type: 'backcover',
    navLabel: 'Back',
    pageNumber: pages.length,
    restaurant,
  });

  // Pair pages into physical double-sided leaves for Desktop 3D open-book spread:
  // Leaf 0: Front = Cover (0), Back = Welcome (1)
  // Leaf k: Front = Page(2k), Back = Page(2k + 1)
  // If an odd number of pages leaves a single last page without a pair before Back Cover,
  // insert a subtle decorative "Chef's Note / Seal" filler or pair Back Cover cleanly on the final back!
  const spreadPages = [...pages];
  if (spreadPages.length % 2 !== 0) {
    // Insert a decorative culinary quote page right before Contact so Back Cover lands on the final back face
    const contactIdx = spreadPages.length - 2;
    spreadPages.splice(contactIdx, 0, {
      id: 'culinary-seal',
      type: 'interlude',
      navLabel: 'Chef’s Promise',
      pageNumber: contactIdx,
      restaurant,
    });
    // Renumber pages sequentially
    spreadPages.forEach((p, idx) => {
      p.pageNumber = idx;
    });
  }

  const leaves = [];
  for (let i = 0; i < spreadPages.length; i += 2) {
    leaves.push({
      leafIndex: i / 2,
      front: spreadPages[i],
      back: spreadPages[i + 1],
    });
  }

  // Map every mobile/nav page id to its desktop leaf index
  const pageIdToLeaf = new Map();
  leaves.forEach((leaf) => {
    if (leaf.front) {
      // Front face of leaf k is visible on the right when flippedCount === k
      pageIdToLeaf.set(leaf.front.id, leaf.leafIndex);
    }
    if (leaf.back) {
      // Back face of leaf k is visible on the left when flippedCount === k + 1
      pageIdToLeaf.set(leaf.back.id, leaf.leafIndex + 1);
    }
  });

  // Filter chapter nav tabs (exclude 'backcover' & 'interlude' from top bookmark tabs so it stays crisp)
  const navChapters = pages
    .filter((p) => p.type !== 'backcover')
    .map((p, mobileIdx) => ({
      id: p.id,
      label: p.navLabel,
      mobilePageIndex: mobileIdx,
      desktopFlippedCount: pageIdToLeaf.get(p.id) ?? 0,
    }));

  return {
    pages,
    spreadPages,
    leaves,
    navChapters,
  };
}
