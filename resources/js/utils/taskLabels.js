export const STATUS_LABELS = {
    todo: 'To do',
    in_progress: 'In progress',
    done: 'Done',
};

export const PRIORITY_LABELS = {
    low: 'Low',
    medium: 'Medium',
    high: 'High',
};

export const STATUS_BADGE_CLASSES = {
    todo: 'bg-gray-100 text-gray-800',
    in_progress: 'bg-yellow-100 text-yellow-800',
    done: 'bg-green-100 text-green-800',
};

export const PRIORITY_BADGE_CLASSES = {
    low: 'bg-slate-100 text-slate-700',
    medium: 'bg-blue-100 text-blue-800',
    high: 'bg-red-100 text-red-800',
};

export function formatStatus(status) {
    return STATUS_LABELS[status] ?? status;
}

export function formatPriority(priority) {
    return PRIORITY_LABELS[priority] ?? priority;
}
