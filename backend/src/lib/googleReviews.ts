import { query, escape } from './db';

// Simulated Google My Business API
export async function fetchMockGoogleReviews(businessId: string) {
  console.log(`Fetching mock Google reviews for business: ${businessId}`);
  
  // Return some dummy reviews
  return [
    {
      id: `google-rev-${Math.random().toString(36).substr(2, 9)}`,
      customer_name: 'John Doe',
      rating: 5,
      comment: 'Great service! They replied to my missed call instantly.',
      review_date: new Date().toISOString(),
    },
    {
      id: `google-rev-${Math.random().toString(36).substr(2, 9)}`,
      customer_name: 'Jane Smith',
      rating: 3,
      comment: 'Good, but could be better.',
      review_date: new Date().toISOString(),
    }
  ];
}

export async function syncBusinessReviews(businessId: string) {
  const reviews = await fetchMockGoogleReviews(businessId);
  const settings = query(`SELECT * FROM business_settings WHERE business_id = '${escape(businessId)}'`);
  
  const autoReplyEnabled = settings?.[0]?.auto_review_reply_enabled;
  const replyLogic = settings?.[0]?.review_reply_logic || 'template';

  for (const rev of reviews) {
    // Check if review exists
    const existing = query(`SELECT id FROM reviews WHERE id = '${escape(rev.id)}'`);
    
    if (!existing || existing.length === 0) {
      console.log(`New review found: ${rev.id} from ${rev.customer_name}`);
      
      // Insert new review
      query(`INSERT INTO reviews (id, business_id, customer_name, rating, comment, review_date) 
             VALUES ('${escape(rev.id)}', '${escape(businessId)}', '${escape(rev.customer_name)}', 
                     ${rev.rating}, '${escape(rev.comment)}', '${rev.review_date}')`);

      // Handle auto-reply
      if (autoReplyEnabled) {
        let replyText = '';
        if (replyLogic === 'template') {
          replyText = rev.rating >= 4 
            ? `Hi ${rev.customer_name}, thanks for the 5-star review! We appreciate your business.`
            : `Hi ${rev.customer_name}, thank you for your feedback. We're always looking to improve.`;
        } else {
          // Placeholder for AI logic
          replyText = `[AI Reply] Thank you ${rev.customer_name} for your ${rev.rating}-star review. We value your feedback on "${rev.comment}".`;
        }

        console.log(`Auto-replying to review ${rev.id}: ${replyText}`);
        
        // Update database
        query(`UPDATE reviews SET reply_text = '${escape(replyText)}', replied_at = CURRENT_TIMESTAMP WHERE id = '${escape(rev.id)}'`);
        
        // Log interaction (optional, but good for tracking)
        const interactionId = crypto.randomUUID();
        query(`INSERT INTO interactions (id, business_id, type, direction, content, status)
               VALUES ('${interactionId}', '${escape(businessId)}', 'google_review_reply', 'outbound', '${escape(replyText)}', 'sent')`);
      }
    }
  }
}

export async function syncAllBusinesses() {
  const businesses = query(`SELECT id FROM businesses`);
  if (!businesses) return;

  for (const biz of businesses) {
    await syncBusinessReviews(biz.id);
  }
}
