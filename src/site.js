// Shared site facts. Used by the React app and by scripts/seo.mjs at build time,
// so the page, the structured data and llms.txt always say the same thing.

export const SITE_URL = 'https://www.alwayshonestrvs.com'
export const BRAND = 'Always Honest RV Rentals'
export const PHONE = '619-992-0289'
export const EMAIL = 'honestrvrentals@gmail.com'
export const OWNER = 'Ekaterina Zvezdova'
export const PICKUP_NAME = 'Sycuan Casino Resort'
export const PICKUP_STREET = '5469 Casino Way'
export const PICKUP_CITY = 'El Cajon'
export const PICKUP_REGION = 'CA'
export const PICKUP_ZIP = '92019'
export const TRIP_PREP = 199
export const ESSENTIALS = 99
export const TAX_RATE = 0.0875
export const PROCESSING_RATE = 0.10

export const faqItems = () => {
  return [
    {
      q: 'How much does it cost to rent an RV in San Diego?',
      a: '<a href="#pricing" style="color: #4A1259; font-weight: 700;">HONEST PRICING WITH STRAIGHT TOTALS AVAILABLE HERE</a>'
    },
    {
      q: 'What is included in the BASE STANDARD package?',
      a: `<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px 32px;">
<div>• Nightly rental rate</div>
<div>• Smart TV upgrade with streaming</div>
<div>• Essential supplies</div>
<div>• Tutorial orientation walkthrough</div>
<div>• Trip start and trip end inspections</div>
<div>• Commercial coverage insurance</div>
<div>• Interior damage protection waiver</div>
<div>• System processing and taxes</div>
<div>• Professional cleaning inside and out</div>
<div>• Full propane and full fuel</div>
</div>`
    },
    {
      q: 'What essential supplies come with every rental?',
      a: `<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px 32px;">
<div><strong>Outdoor:</strong></div>
<div><strong>Indoor:</strong></div>
<div>• Power cable</div>
<div>• Septic-safe toilet paper</div>
<div>• Fresh water hose</div>
<div>• Hand soap</div>
<div>• Septic hose</div>
<div>• Dish soap</div>
<div>• Blocks and chocks (on request)</div>
<div>• Sponge and paper towels</div>
<div></div>
<div>• Surface wipes</div>
<div></div>
<div>• Pot, pan and utensils</div>
<div></div>
<div>• 4 camping sets (plates, bowls, cups)</div>
<div></div>
<div>• Trash can with bag</div>
<div></div>
<div>• Broom and mop</div>
</div>`
    },
    {
      q: 'Where do I pick up and return the RV?',
      a: `<strong>${PICKUP_NAME}</strong> - ${PICKUP_STREET}, ${PICKUP_CITY}, ${PICKUP_REGION} ${PICKUP_ZIP}<br/><br/>Pickup is at 2:00 PM | Return is at 12:00 PM<br/><br/>Early pickup and late return can be requested as add-ons.`
    },
    {
      q: 'Do you deliver RVs and trailers?',
      a: 'Yes. Trailers can be delivered, set up and picked up at your campsite in the San Diego area for $399. Ask about other locations.'
    },
    {
      q: 'What is the cancellation policy?',
      a: `<div style="display: grid; gap: 12px;">
<div><strong>Same Day:</strong> Cancel the same day you book for a free full refund.</div>
<div><strong>30+ Days Out:</strong> Your payment becomes a future trip credit, less 10% processing.</div>
<div><strong>Within 30 Days:</strong> Bookings are non-refundable.</div>
<div><em>Extenuating circumstances and emergencies are reviewed case by case.</em></div>
</div>`
    },
    {
      q: 'Is there a discount for paying directly?',
      a: 'Yes. Pay direct with Zelle and the 10% system processing is waived.'
    },
    {
      q: 'How many miles are included?',
      a: `<strong>Motorhomes:</strong> 150 miles per night<br/>$1 per mile after + $100 Overage Fee (after exceeding 100 miles over allowance)<br/><br/><em>*Travel trailers and fifth wheels have unlimited mileage.</em>`
    },
    {
      q: 'How many generator hours are included?',
      a: `<strong>Motorhomes:</strong> 6 generator hours per night<br/>$5 per hour after + $100 Overage Fee (after exceeding 10 hours over allowance)<br/><br/><em>*Portable generators have unlimited hours.</em>`
    },
    {
      q: 'Are dogs allowed?',
      a: 'Dogs are welcome with approval for a $100 fee per dog.'
    },
    {
      q: 'Can I tow a trailer myself?',
      a: 'Yes, if your vehicle is rated to tow the trailer and has a brake controller and the right hitch. Each listing shows the towing requirement. Not sure? Ask before you book, or add delivery and setup.'
    },
    {
      q: 'Want to enhance your experience?',
      a: '<a href="#addons" style="color: #4A1259; font-weight: 700;">Select add-ons</a>'
    }
  ]
}
