export const dateHelpers = {
  getToday() {
    return new Date().toISOString().split('T')[0];
  },

  formatDate(date) {
    return date.toISOString().split('T')[0];
  },

  getDaysInMonth(year, month) {
    return new Date(year, month + 1, 0).getDate();
  },

  calculateStreak(completions) {
    if (completions.length === 0) return 0;
    
    const sorted = [...completions].sort().reverse();
    let streak = 0;
    const today = new Date();
    
    for (let i = 0; i < sorted.length; i++) {
      const checkDate = new Date(today);
      checkDate.setDate(today.getDate() - i);
      const checkStr = this.formatDate(checkDate);
      
      if (sorted.includes(checkStr)) {
        streak++;
      } else {
        break;
      }
    }
    
    return streak;
  },

  calculateCompletionRate(completions, createdAt) {
    const created = new Date(createdAt);
    const today = new Date();
    const daysSinceCreation = Math.floor(
      (today.getTime() - created.getTime()) / (1000 * 60 * 60 * 24)
    ) + 1;
    
    return Math.round((completions.length / daysSinceCreation) * 100);
  },

  getMonthName(month) {
    const months = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    return months[month];
  },
};