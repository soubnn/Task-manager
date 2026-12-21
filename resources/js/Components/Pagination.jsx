import { router } from '@inertiajs/react';

function formatLabel(label) {
    return label
        .replace(/&laquo;/g, '«')
        .replace(/&raquo;/g, '»')
        .replace(/&amp;/g, '&');
}

export default function Pagination({ links }) {
    if (!links || links.length <= 3) {
        return null;
    }

    return (
        <div className="flex flex-wrap gap-2 mt-6">
            {links.map((link, i) => (
                <button
                    key={i}
                    type="button"
                    disabled={!link.url}
                    onClick={() => link.url && router.visit(link.url)}
                    className={`border rounded px-3 py-2 text-sm ${
                        link.active ? 'bg-blue-600 text-white border-blue-600' : 'bg-white'
                    } ${!link.url ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                    {formatLabel(link.label)}
                </button>
            ))}
        </div>
    );
}
