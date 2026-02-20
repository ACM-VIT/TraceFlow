import React from 'react';
import BoxColors from './BoxColors';

const ALGORITHM_COLORS = {
  bubble: [
    { key: 'active',      label: 'Current (i)'   },
    { key: 'comparing',   label: 'Comparing (j)' },
    { key: 'swapping',    label: 'Swapped'       },
    { key: 'sorted',      label: 'Sorted'         },
  ],
  selection: [
    { key: 'outerLoop',   label: 'Outer Loop (i)' },
    { key: 'minIndex',    label: 'Min Index'       },
    { key: 'comparing',   label: 'Comparing (j)'  },
    { key: 'foundNewMin', label: 'New Min Found'   },
    { key: 'swapping',    label: 'Swapping'        },
    { key: 'sorted',      label: 'Sorted'          },
  ],
  insertion: [
    { key: 'active',      label: 'Key (extracted)' },
    { key: 'pivot',       label: 'Key (moving)'    },
    { key: 'comparing',   label: 'Comparing'       },
    { key: 'found',       label: 'Inserted'        },
    { key: 'swapping',    label: 'Shifting'        },
    { key: 'sorted',      label: 'Sorted'          },
  ],
  quick: [
    { key: 'pivot',       label: 'Pivot'        },
    { key: 'active',      label: 'Comparing (j)'},
    { key: 'swapping',    label: 'Swapping'     },
    { key: 'pivotPlaced', label: 'Pivot Placed' },
    { key: 'sorted',      label: 'Sorted'       },
  ],
  merge: [
    { key: 'left',        label: 'Left Half'  },
    { key: 'right',       label: 'Right Half' },
    { key: 'comparing',   label: 'Comparing'  },
    { key: 'active',      label: 'Merged'     },
    { key: 'sorted',      label: 'Sorted'     },
  ],
  linear: [
    { key: 'active',      label: 'Checking' },
    { key: 'found',       label: 'Found'    },
  ],
  binary: [
    { key: 'active',      label: 'Left / Right'   },
    { key: 'pivot',       label: 'Mid'            },
    { key: 'comparing',   label: 'Comparing Mid'  },
    { key: 'found',       label: 'Found'          },
  ]
};



export default function ColorLegend({ algorithm }) {
  const items = algorithm?.id && ALGORITHM_COLORS[algorithm.id]
    ? ALGORITHM_COLORS[algorithm.id]
    : [];

  if (items.length === 0) return null;

  return (
    <div className="flex items-center gap-3 flex-wrap">
      {items.map(({ key, label }) => (
        <div key={key} className="flex items-center gap-1.5">
          <span
            className={`inline-block w-3 h-3 rounded-sm ${BoxColors[key] || 'bg-gray-400'}`}
          />
          <span className="text-gray-400 text-xs">{label}</span>
        </div>
      ))}
    </div>
  );
}