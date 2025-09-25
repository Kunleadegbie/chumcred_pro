'use client'
import { loadStripe } from '@stripe/stripe-js'
export default function Pricing(){
  async function checkout(price:'monthly'|'annual'){
    const stripe = await loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || '')
    alert('Stripe checkout would start here for '+price+' (server integration required).')
  }
  return (
    <div className="container">
      <h1>Pricing</h1>
      <div className="grid grid-2">
        <div className="card"><h3>Pro Monthly</h3><p>$20/month</p><button className="btn" onClick={()=>checkout('monthly')}>Subscribe</button></div>
        <div className="card"><h3>Pro Annual</h3><p>$200/year</p><button className="btn" onClick={()=>checkout('annual')}>Subscribe</button></div>
      </div>
      <p style={{marginTop:12}}>Note: Demo implementation. Add Stripe server endpoints for real payments.</p>
    </div>
  )
}
