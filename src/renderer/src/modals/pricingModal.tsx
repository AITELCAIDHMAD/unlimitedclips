import { Button } from '@/components/ui/button'
import {
    Dialog,
    DialogBody,
    DialogContent,
    DialogHeader,
    DialogTitle
} from '@/components/ui/dialog'
import { Check, Crown, Lock } from 'lucide-react'
import * as React from 'react'

interface PricingModalProps {
    open: boolean
    onOpenChange: (open: boolean) => void
}

// License component for users who already have a license
function LicenseComponent({ licenseKey }: { licenseKey: string }): React.JSX.Element {
    return (
        <div className="flex flex-col items-center gap-[24px] py-[32px]">
            <div className="flex h-[80px] w-[80px] items-center justify-center rounded-full bg-green-500/10">
                <Crown className="h-[40px] w-[40px] text-green-500" />
            </div>
            <div className="text-center">
                <h3 className="text-[24px] font-bold text-green-500 mb-[8px]">Active License</h3>
                <p className="text-[14px] text-muted-foreground mb-[16px]">
                    You have unlimited access to all features
                </p>
                <div className="bg-muted rounded-lg p-[16px] inline-block">
                    <p className="text-[12px] text-muted-foreground mb-[4px]">License Key</p>
                    <code className="text-[14px] font-mono font-semibold">{licenseKey}</code>
                </div>
            </div>
            <div className="w-full space-y-[12px]">
                <div className="flex items-center gap-[8px] text-[14px]">
                    <Check className="h-[16px] w-[16px] text-green-500" />
                    <span>Generate unlimited clips forever</span>
                </div>
                <div className="flex items-center gap-[8px] text-[14px]">
                    <Check className="h-[16px] w-[16px] text-green-500" />
                    <span>Priority support</span>
                </div>
                <div className="flex items-center gap-[8px] text-[14px]">
                    <Check className="h-[16px] w-[16px] text-green-500" />
                    <span>All future updates included</span>
                </div>
                <div className="flex items-center gap-[8px] text-[14px]">
                    <Check className="h-[16px] w-[16px] text-green-500" />
                    <span>No watermarks or trademarks</span>
                </div>
            </div>
        </div>
    )
}

export function PricingModal({ open, onOpenChange }: PricingModalProps): React.JSX.Element {
    // Check if user has a license (you can replace this with actual license checking logic)
    const [hasLicense, setHasLicense] = React.useState(false)
    const [licenseKey, setLicenseKey] = React.useState('')
    const [isLoading, setIsLoading] = React.useState(false)

    React.useEffect(() => {
        // Check for existing license when modal opens
        if (open) {
            checkLicense()
        }
    }, [open])

    const checkLicense = async (): Promise<void> => {
        try {
            // Replace this with actual license checking logic
            // For example: check localStorage, query backend, etc.
            const storedLicense = localStorage.getItem('unlimitedclips_license')
            if (storedLicense) {
                setHasLicense(true)
                setLicenseKey(storedLicense)
            }
        } catch (error) {
            console.error('Error checking license:', error)
        }
    }

    const handleStripeCheckout = async (): Promise<void> => {
        setIsLoading(true)
        try {
            // Replace with your actual Stripe checkout logic
            // This is a placeholder - you'll need to set up Stripe on your backend

            // Example: Open Stripe Checkout
            // const response = await fetch('YOUR_BACKEND_URL/create-checkout-session', {
            //   method: 'POST',
            //   headers: { 'Content-Type': 'application/json' },
            //   body: JSON.stringify({ priceId: 'YOUR_STRIPE_PRICE_ID' })
            // })
            // const { url } = await response.json()
            // window.location.href = url

            // For now, open a placeholder URL (replace with your Stripe payment link)
            const stripePaymentLink = 'https://buy.stripe.com/YOUR_PAYMENT_LINK'
            window.open(stripePaymentLink, '_blank')

            // Or use window.electron.openExternal if you have IPC set up
            // window.electron.openExternal(stripePaymentLink)

        } catch (error) {
            console.error('Error initiating checkout:', error)
            alert('Unable to open payment page. Please try again.')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-[500px]" onClose={() => onOpenChange(false)}>
                <DialogHeader>
                    <DialogTitle className="text-center">
                        {hasLicense ? 'Your License' : 'Unlock Unlimited Clips'}
                    </DialogTitle>
                </DialogHeader>

                <DialogBody>
                    {hasLicense ? (
                        <LicenseComponent licenseKey={licenseKey} />
                    ) : (
                        <div className="space-y-[24px]">
                            {/* Limited Offer Badge */}
                            <div className="flex justify-center">
                                <div className="inline-flex items-center gap-[8px] rounded-full bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 px-[16px] py-[8px]">
                                    <Crown className="h-[16px] w-[16px] text-purple-500" />
                                    <span className="text-[14px] font-semibold text-purple-500">
                                        Limited Offer
                                    </span>
                                </div>
                            </div>

                            {/* Price */}
                            <div className="text-center">
                                <div className="flex items-baseline justify-center gap-[8px]">
                                    <span className="text-[48px] font-bold">$120</span>
                                    <span className="text-[18px] text-muted-foreground line-through">$299</span>
                                </div>
                                <p className="text-[14px] text-muted-foreground mt-[4px]">
                                    One-time payment • Lifetime access
                                </p>
                            </div>

                            {/* Features */}
                            <div className="space-y-[16px] py-[24px]">
                                <h4 className="font-semibold text-[16px] mb-[12px]">What's included:</h4>
                                <div className="space-y-[12px]">
                                    <div className="flex items-start gap-[12px]">
                                        <div className="flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-full bg-primary/10">
                                            <Check className="h-[14px] w-[14px] text-primary" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-[14px]">Generate unlimited clips forever</p>
                                            <p className="text-[13px] text-muted-foreground">
                                                No monthly limits, create as many clips as you need
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-[12px]">
                                        <div className="flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-full bg-primary/10">
                                            <Check className="h-[14px] w-[14px] text-primary" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-[14px]">Priority Support</p>
                                            <p className="text-[13px] text-muted-foreground">
                                                Get help when you need it from our support team
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-[12px]">
                                        <div className="flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-full bg-primary/10">
                                            <Check className="h-[14px] w-[14px] text-primary" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-[14px]">Future Updates</p>
                                            <p className="text-[13px] text-muted-foreground">
                                                All future features and improvements included
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-[12px]">
                                        <div className="flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-full bg-primary/10">
                                            <Check className="h-[14px] w-[14px] text-primary" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-[14px]">No Trademarks</p>
                                            <p className="text-[13px] text-muted-foreground">
                                                Clean exports without any watermarks or branding
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Stripe Button */}
                            <Button
                                onClick={handleStripeCheckout}
                                disabled={isLoading}
                                size="lg"
                                className="w-full h-[48px] text-[16px] font-semibold bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                            >
                                {isLoading ? (
                                    <>
                                        <div className="h-[16px] w-[16px] animate-spin rounded-full border-[2px] border-white border-t-transparent" />
                                        Processing...
                                    </>
                                ) : (
                                    <>
                                        <Lock className="h-[18px] w-[18px]" />
                                        Get Lifetime Access
                                    </>
                                )}
                            </Button>

                            {/* Stripe Security Badge */}
                            <div className="flex items-center justify-center gap-[8px] text-[12px] text-muted-foreground">
                                <Lock className="h-[12px] w-[12px]" />
                                <span>Payment secured by Stripe</span>
                            </div>

                            {/* Money Back Guarantee (optional) */}
                            <p className="text-center text-[12px] text-muted-foreground">
                                30-day money-back guarantee • No questions asked
                            </p>
                        </div>
                    )}
                </DialogBody>

            </DialogContent>
        </Dialog>
    )
}
