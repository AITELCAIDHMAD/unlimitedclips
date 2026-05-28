import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@renderer/components/ui/input'
import { Label } from '@renderer/components/ui/label'
import { useAppStore } from '@renderer/context/zustend'
import { PricingModal } from '@renderer/modals/pricingModal'
import {
    Check,
    Clock,
    Copy,
    Crown,
    Eye,
    EyeOff,
    Key,
    Shield,
    ShoppingCart,
    Sparkles,
    X,
    Zap
} from 'lucide-react'
import { useState } from 'react'

export default function LicensePage() {
    const { licenseKey, isPremium, setLicenseKey, setIsPremium } = useAppStore()
    const [openPricingModal, setOpenPricingModal] = useState(false)
    const [showKey, setShowKey] = useState(false)
    const [inputKey, setInputKey] = useState('')
    const [isActivating, setIsActivating] = useState(false)
    const [copied, setCopied] = useState(false)
    const [activationMessage, setActivationMessage] = useState<{
        type: 'success' | 'error'
        text: string
    } | null>(null)

    const handleActivateLicense = async () => {
        if (!inputKey.trim()) {
            setActivationMessage({ type: 'error', text: 'Please enter a license key' })
            return
        }

        setIsActivating(true)
        setActivationMessage(null)

        // Simulate license validation (replace with actual validation logic)
        await new Promise((resolve) => setTimeout(resolve, 1000))

        // Example validation logic - replace with actual API call
        const isValid = inputKey.trim().length >= 10 // Simple validation for demo

        if (isValid) {
            setLicenseKey(inputKey.trim())
            setIsPremium(true)
            setActivationMessage({ type: 'success', text: 'License activated successfully!' })
            setInputKey('')
        } else {
            setActivationMessage({ type: 'error', text: 'Invalid license key. Please try again.' })
        }

        setIsActivating(false)
    }

    const handleRemoveLicense = () => {
        if (confirm('Are you sure you want to remove your license key?')) {
            setLicenseKey(null)
            setIsPremium(false)
            setActivationMessage(null)
        }
    }

    const handleBuyLicense = () => {
        setOpenPricingModal(true)
    }

    const handleCopyKey = async () => {
        if (licenseKey) {
            await navigator.clipboard.writeText(licenseKey)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        }
    }

    return (
        <>
            <div className="mx-auto max-w-[900px] space-y-[32px] pb-[32px]">
                {/* Header with gradient */}
                <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent rounded-lg blur-3xl -z-10"></div>
                    <div className="space-y-[12px]">
                        <div className="flex items-center gap-[12px]">
                            <div className="flex h-[48px] w-[48px] items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary/60 shadow-lg shadow-primary/20">
                                <Key className="h-[24px] w-[24px] text-white" />
                            </div>
                            <div>
                                <h1 className="text-[28px] font-bold tracking-tight">License Management</h1>
                                <p className="text-[14px] text-muted-foreground">
                                    Manage your UnlimitedClips license and unlock premium features
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Current License Status */}
                <Card className="border-2  overflow-hidden relative p-5">
                    {isPremium && (
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-green-500/5 pointer-events-none"></div>
                    )}
                    <CardHeader className="relative">
                        <div className="flex items-start justify-between">
                            <div className="space-y-[4px]">
                                <CardTitle className="flex items-center gap-[12px] text-[20px] p-5">
                                    <div className="flex h-[36px] w-[36px] items-center justify-center rounded-lg bg-primary/10">
                                        {isPremium ? (
                                            <Crown className="h-[20px] w-[20px] text-primary" />
                                        ) : (
                                            <Key className="h-[20px] w-[20px] text-muted-foreground" />
                                        )}
                                    </div>
                                    License Status
                                </CardTitle>
                                <CardDescription className="text-[13px]">
                                    {isPremium
                                        ? 'You have an active premium license'
                                        : 'No active license found'}
                                </CardDescription>
                            </div>
                            {isPremium && (
                                <div className="flex items-center gap-[6px] rounded-full bg-gradient-to-r from-green-500 to-emerald-500 px-[12px] py-[6px] shadow-lg shadow-green-500/20">
                                    <Sparkles className="h-[14px] w-[14px] text-white" />
                                    <span className="text-[12px] font-semibold text-white">ACTIVE</span>
                                </div>
                            )}
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-[20px] relative">
                        {licenseKey ? (
                            <>
                                <div className="space-y-[10px]">
                                    <Label htmlFor="current-license" className="text-[13px] font-semibold">
                                        Your License Key
                                    </Label>
                                    <div className="flex gap-[8px]">
                                        <div className="relative flex-1">
                                            <Input
                                                id="current-license"
                                                type={showKey ? 'text' : 'password'}
                                                value={licenseKey}
                                                readOnly
                                                className="pr-[80px] font-mono text-[13px] bg-muted/30 border-2 focus-visible:border-primary transition-colors"
                                            />
                                            <div className="absolute right-[8px] top-1/2 -translate-y-1/2 flex gap-[4px]">
                                                <button
                                                    type="button"
                                                    onClick={() => setShowKey(!showKey)}
                                                    className="flex h-[32px] w-[32px] items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-all"
                                                    title={showKey ? 'Hide key' : 'Show key'}
                                                >
                                                    {showKey ? (
                                                        <EyeOff className="h-[16px] w-[16px]" />
                                                    ) : (
                                                        <Eye className="h-[16px] w-[16px]" />
                                                    )}
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={handleCopyKey}
                                                    className="flex h-[32px] w-[32px] items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-all"
                                                    title="Copy license key"
                                                >
                                                    {copied ? (
                                                        <Check className="h-[16px] w-[16px] text-green-600" />
                                                    ) : (
                                                        <Copy className="h-[16px] w-[16px]" />
                                                    )}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-[12px] rounded-xl bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 p-[16px] border border-green-200 dark:border-green-800">
                                    <div className="flex h-[36px] w-[36px] items-center justify-center rounded-full bg-green-500 shadow-lg shadow-green-500/30">
                                        <Check className="h-[18px] w-[18px] text-white" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-[14px] font-semibold text-green-700 dark:text-green-400">
                                            Premium Features Activated
                                        </p>
                                        <p className="text-[12px] text-green-600 dark:text-green-500">
                                            All premium features are unlocked and ready to use
                                        </p>
                                    </div>
                                </div>

                                <Button
                                    variant="outline"
                                    onClick={handleRemoveLicense}
                                    className="w-full border-destructive/30 text-destructive hover:bg-destructive hover:text-destructive-foreground transition-all"
                                >
                                    <X className="h-[16px] w-[16px] mr-[8px]" />
                                    Remove License
                                </Button>
                            </>
                        ) : (
                            <div className="flex items-start gap-[12px] rounded-xl bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-950/30 dark:to-yellow-950/30 p-[16px] border border-amber-200 dark:border-amber-800">
                                <div className="flex h-[36px] w-[36px] items-center justify-center rounded-full bg-amber-500 shadow-lg shadow-amber-500/30 flex-shrink-0">
                                    <Key className="h-[18px] w-[18px] text-white" />
                                </div>
                                <div>
                                    <p className="text-[14px] font-semibold text-amber-700 dark:text-amber-400 mb-[4px]">
                                        No License Key Activated
                                    </p>
                                    <p className="text-[13px] text-amber-600 dark:text-amber-500">
                                        Add a license key below to unlock all premium features and capabilities
                                    </p>
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Activate License */}
                {!licenseKey && (
                    <Card className="border-2 border-primary/20  p-5">
                        <CardHeader>
                            <div className="flex items-center gap-[12px]">
                                <div className="flex h-[36px] w-[36px] items-center justify-center rounded-lg bg-primary/10">
                                    <Zap className="h-[20px] w-[20px] text-primary" />
                                </div>
                                <div>
                                    <CardTitle className="text-[20px]">Activate License</CardTitle>
                                    <CardDescription className="text-[13px]">
                                        Enter your license key to unlock premium features
                                    </CardDescription>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-[20px]">
                            <div className="space-y-[10px]">
                                <Label htmlFor="license-input" className="text-[13px] font-semibold">
                                    License Key
                                </Label>
                                <Input
                                    id="license-input"
                                    type="text"
                                    placeholder="XXXX-XXXX-XXXX-XXXX"
                                    value={inputKey}
                                    onChange={(e) => setInputKey(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            handleActivateLicense()
                                        }
                                    }}
                                    className="font-mono text-[14px] border-2 focus-visible:border-primary transition-colors h-[44px]"
                                />
                                <p className="text-[12px] text-muted-foreground">
                                    Enter the license key you received after purchase
                                </p>
                            </div>

                            {activationMessage && (
                                <div
                                    className={`flex items-start gap-[12px] rounded-xl p-[16px] border text-[13px] font-medium animate-in slide-in-from-top-2 ${activationMessage.type === 'success'
                                        ? 'bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 border-green-200 dark:border-green-800 text-green-700 dark:text-green-400'
                                        : 'bg-gradient-to-r from-red-50 to-rose-50 dark:from-red-950/30 dark:to-rose-950/30 border-red-200 dark:border-red-800 text-red-700 dark:text-red-400'
                                        }`}
                                >
                                    <div
                                        className={`flex h-[32px] w-[32px] items-center justify-center rounded-full flex-shrink-0 ${activationMessage.type === 'success'
                                            ? 'bg-green-500 shadow-lg shadow-green-500/30'
                                            : 'bg-red-500 shadow-lg shadow-red-500/30'
                                            }`}
                                    >
                                        {activationMessage.type === 'success' ? (
                                            <Check className="h-[16px] w-[16px] text-white" />
                                        ) : (
                                            <X className="h-[16px] w-[16px] text-white" />
                                        )}
                                    </div>
                                    <div className="flex-1 pt-[4px]">
                                        {activationMessage.text}
                                    </div>
                                </div>
                            )}

                            <Button
                                onClick={handleActivateLicense}
                                disabled={isActivating}
                                className="w-full h-[44px] text-[14px] font-semibold shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all"
                            >
                                {isActivating ? (
                                    <>
                                        <div className="mr-[8px] h-[16px] w-[16px] animate-spin rounded-full border-[2px] border-white border-t-transparent"></div>
                                        Activating License...
                                    </>
                                ) : (
                                    <>
                                        <Key className="h-[18px] w-[18px] mr-[8px]" />
                                        Activate License
                                    </>
                                )}
                            </Button>
                        </CardContent>
                    </Card>
                )}

                {/* Purchase License */}
                {!isPremium && (
                    <Card className="border-2 overflow-hidden relative bg-gradient-to-br from-card to-card/50 p-5">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-purple-500/5 pointer-events-none"></div>
                        <CardHeader className="relative">
                            <div className="flex items-center gap-[12px]">
                                <div className="flex h-[36px] w-[36px] items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary/60 shadow-lg shadow-primary/20">
                                    <ShoppingCart className="h-[20px] w-[20px] text-white" />
                                </div>
                                <div>
                                    <CardTitle className="text-[20px]">Purchase a License</CardTitle>
                                    <CardDescription className="text-[13px]">
                                        Get lifetime access with a one-time payment
                                    </CardDescription>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="relative">
                            <div className="space-y-[20px]">
                                <div className="rounded-xl bg-gradient-to-br from-primary/10 via-primary/5 to-transparent p-[20px] border border-primary/20">
                                    <div className="flex items-center gap-[8px] mb-[16px]">
                                        <Crown className="h-[20px] w-[20px] text-primary" />
                                        <h3 className="text-[18px] font-bold">Premium Features</h3>
                                    </div>
                                    <div className="grid gap-[12px]">
                                        <div className="flex items-start gap-[12px] group">
                                            <div className="flex h-[32px] w-[32px] items-center justify-center rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors flex-shrink-0">
                                                <Zap className="h-[16px] w-[16px] text-primary" />
                                            </div>
                                            <div className="flex-1 pt-[4px]">
                                                <p className="text-[14px] font-semibold">Unlimited video clips and projects</p>
                                                <p className="text-[12px] text-muted-foreground">Create as many clips as you need</p>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-[12px] group">
                                            <div className="flex h-[32px] w-[32px] items-center justify-center rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors flex-shrink-0">
                                                <Sparkles className="h-[16px] w-[16px] text-primary" />
                                            </div>
                                            <div className="flex-1 pt-[4px]">
                                                <p className="text-[14px] font-semibold">Advanced editing tools</p>
                                                <p className="text-[12px] text-muted-foreground">Professional features and effects</p>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-[12px] group">
                                            <div className="flex h-[32px] w-[32px] items-center justify-center rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors flex-shrink-0">
                                                <Shield className="h-[16px] w-[16px] text-primary" />
                                            </div>
                                            <div className="flex-1 pt-[4px]">
                                                <p className="text-[14px] font-semibold">Priority support</p>
                                                <p className="text-[12px] text-muted-foreground">Get help when you need it</p>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-[12px] group">
                                            <div className="flex h-[32px] w-[32px] items-center justify-center rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors flex-shrink-0">
                                                <Clock className="h-[16px] w-[16px] text-primary" />
                                            </div>
                                            <div className="flex-1 pt-[4px]">
                                                <p className="text-[14px] font-semibold">Lifetime updates</p>
                                                <p className="text-[12px] text-muted-foreground">All future updates included</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="rounded-xl bg-gradient-to-r from-primary/10 to-purple-500/10 p-[16px] border border-primary/20">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-[12px] text-muted-foreground">One-time payment</p>
                                            <p className="text-[24px] font-bold">$120</p>
                                        </div>
                                        <div className="flex items-center gap-[6px] rounded-full bg-green-500 px-[12px] py-[6px]">
                                            <Sparkles className="h-[14px] w-[14px] text-white" />
                                            <span className="text-[12px] font-semibold text-white">BEST VALUE</span>
                                        </div>
                                    </div>
                                </div>

                                <Button
                                    onClick={handleBuyLicense}
                                    className="w-full h-[48px] text-[15px] font-bold bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-xl shadow-primary/30 hover:shadow-2xl hover:shadow-primary/40 transition-all"
                                    size="lg"
                                >
                                    <ShoppingCart className="h-[18px] w-[18px] mr-[8px]" />
                                    Buy License Now
                                </Button>
                                <p className="text-[11px] text-center text-muted-foreground">
                                    Secure payment • Instant delivery • 30-day money-back guarantee
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>


            {openPricingModal && <PricingModal open={openPricingModal} onOpenChange={setOpenPricingModal} />}


        </>
    )
}
