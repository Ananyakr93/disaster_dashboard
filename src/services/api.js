/*
  BACKEND INTEGRATION GUIDE
  ─────────────────────────
  GET  /need-cards              → getAllNeedCards()
       Filter client-side:
         Public:  show_pd=true, fulfilled=false       → filterPublicCards()
         Admin:   pending_approval=true, show_pd=false → filterPendingCards()

  POST /need-cards/decision     → submitDecision(id, approved)
       Body: { "need-card-ID": id, "approved": bool }

  POST /need-cards/take-up      → takeUpNeedCard(id, name, phone, email)
       Body: { "ID": id, "Name": name, "Ph num": phoneNumber, "Email": email }
       After success: optimistically update done_by in local state via updateCardInList()
       Card remains visible on public dashboard. FulfillmentStatus changes to "In progress".

  POST /incident/new            → createIncident(name)
       Body: { "incident-name": name }
*/

import { NEED_CARDS } from '../data/needCards';
import { INCIDENTS } from '../data/incidents';
import { ACTIVITY_FEED } from '../data/activityFeed';

// In-memory state for mock API
let currentNeedCards = [...NEED_CARDS];
let currentIncidents = [...INCIDENTS];
let currentActivityFeed = [...ACTIVITY_FEED];

// Helper to simulate network delay
const delay = (min = 400, max = 800) => {
  const ms = Math.floor(Math.random() * (max - min + 1)) + min;
  return new Promise(resolve => setTimeout(resolve, ms));
};

export const api = {
  async getPublicNeedCards() {
    await delay();
    const data = currentNeedCards.filter(
      card => card.show_pd === true && card.fulfilled === false
    );
    return { data, error: null };
  },

  async getPendingApprovalCards() {
    await delay();
    const data = currentNeedCards.filter(
      card => card.pending_approval === true && card.show_pd === false && card.fulfilled === false
    );
    return { data, error: null };
  },

  async getAllNeedCards() {
    await delay();
    return { data: currentNeedCards, error: null };
  },

  async submitDecision(needCardId, approved) {
    await delay();
    const index = currentNeedCards.findIndex(card => card.id === needCardId);
    if (index === -1) {
      return { data: null, error: "Need card not found" };
    }

    const updatedCard = { ...currentNeedCards[index] };
    if (approved) {
      updatedCard.show_pd = true;
      updatedCard.pending_approval = false;
    } else {
      updatedCard.pending_approval = false;
      updatedCard.show_pd = false;
    }

    currentNeedCards[index] = updatedCard;

    // Log to activity feed
    currentActivityFeed.unshift({
      id: `log_${Date.now()}`,
      type: "admin",
      message: `Admin ${approved ? 'approved' : 'rejected'} need card: ${updatedCard.item}`,
      timestamp: new Date().toISOString()
    });

    return { data: updatedCard, error: null };
  },

  async takeUpNeedCard(id, name, phone, email) {
    await delay();
    const index = currentNeedCards.findIndex(card => card.id === id);
    if (index === -1) {
      return { data: null, error: "Need card not found" };
    }

    const updatedCard = { ...currentNeedCards[index] };
    updatedCard.done_by = name;
    
    currentNeedCards[index] = updatedCard;

    // Log to activity feed
    currentActivityFeed.unshift({
      id: `log_${Date.now()}`,
      type: "volunteer",
      message: `${name} took up: ${updatedCard.item}`,
      timestamp: new Date().toISOString()
    });

    return { 
      data: { success: true, need_card_id: id, assigned_to: name }, 
      error: null 
    };
  },

  async createIncident(incidentName) {
    // Simulates 8.5s AI pipeline delay
    await delay(8500, 8500);
    
    const newIncident = {
      incident_id: `inc_${Date.now()}`,
      name: incidentName,
      status: "verifying"
    };

    // Log to activity feed
    currentActivityFeed.unshift({
      id: `log_${Date.now()}`,
      type: "system",
      message: `New incident registered: ${incidentName} (${newIncident.incident_id})`,
      timestamp: new Date().toISOString()
    });

    return { data: newIncident, error: null };
  },

  async getActivityFeed() {
    await delay();
    // Sort newest first based on timestamp
    const data = [...currentActivityFeed].sort(
      (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
    return { data, error: null };
  }
};
