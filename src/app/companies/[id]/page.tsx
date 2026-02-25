'use client';

import { use, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ExternalLink, Sparkles, BookmarkPlus, BookmarkCheck } from 'lucide-react';
import companiesData from '@/data/mockCompanies.json';
import { Company, EnrichedData } from '@/types';
import { useAppStore } from '@/store/useAppStore';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';

export default function CompanyProfilePage({ params }: { params: Promise<{ id: string }> }) {
    const router = useRouter();
    const resolvedParams = use(params);

    const company = companiesData.find(c => c.id === resolvedParams.id);

    const { notes, saveNote, enrichedCache, cacheEnrichedData, lists, addCompanyToList } = useAppStore();
    const [noteText, setNoteText] = useState('');

    const [isEnriching, setIsEnriching] = useState(false);
    const [enrichmentError, setEnrichmentError] = useState<string | null>(null);

    useEffect(() => {
        if (company && notes[company.id]) {
            setNoteText(notes[company.id]);
        }
    }, [company, notes]);

    if (!company) {
        return <div className="p-8 text-center text-muted-foreground">Company not found.</div>;
    }

    const enrichedData = enrichedCache[company.id];

    const handleEnrich = async () => {
        setIsEnriching(true);
        setEnrichmentError(null);
        try {
            const res = await fetch(`/api/enrich?url=https://${company.domain}`);
            if (!res.ok) throw new Error('Failed to fetch enrichment data');
            const data: EnrichedData = await res.json();
            cacheEnrichedData(company.id, data);
        } catch (err) {
            console.error(err);
            setEnrichmentError('Live enrichment failed. Check console or API keys.');
        } finally {
            setIsEnriching(false);
        }
    };

    const handleSaveNote = () => {
        saveNote(company.id, noteText);
    };

    return (
        <div className="flex flex-col h-full overflow-y-auto p-8 max-w-5xl mx-auto space-y-6">

            <Button variant="ghost" className="w-fit -ml-4 text-muted-foreground" onClick={() => router.back()}>
                <ArrowLeft className="mr-2 h-4 w-4" /> Back to Companies
            </Button>

            {/* Header Profile Section */}
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 bg-background p-6 rounded-xl border shadow-sm">
                <div className="space-y-4">
                    <div className="flex items-center gap-3">
                        <h1 className="text-3xl font-bold tracking-tight">{company.name}</h1>
                        <a href={`https://${company.domain}`} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary">
                            <ExternalLink className="h-5 w-5" />
                        </a>
                    </div>
                    <p className="text-lg text-muted-foreground max-w-2xl">{company.description}</p>

                    <div className="flex flex-wrap gap-2">
                        <Badge variant="secondary">{company.industry}</Badge>
                        <Badge variant="outline">{company.location}</Badge>
                        <Badge variant="outline">Founded {company.foundedYear}</Badge>
                    </div>
                </div>

                <div className="flex flex-col items-end gap-3 shrink-0">
                    <div className="text-right">
                        <div className="text-2xl font-bold">${company.totalFunding}M</div>
                        <div className="text-sm text-muted-foreground">{company.fundingStage}</div>
                    </div>
                    <div className="text-right">
                        <div className="font-medium">{company.employeeCount.toLocaleString()}</div>
                        <div className="text-sm text-muted-foreground">Employees</div>
                    </div>
                    <Button variant="outline" className="mt-2 w-full">
                        <BookmarkPlus className="mr-2 h-4 w-4" /> Save to List
                    </Button>
                </div>
            </div>

            {/* Grid Layout for Enrichment and Notes */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                {/* Left Column: AI Enrichment (2/3 width) */}
                <div className="md:col-span-2 space-y-6">
                    <Card className="border-primary/20 shadow-sm relative overflow-hidden bg-gradient-to-b from-background to-primary/5">
                        <CardHeader className="pb-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <CardTitle className="flex items-center gap-2">
                                        <Sparkles className="h-5 w-5 text-primary" />
                                        Live AI Enrichment
                                    </CardTitle>
                                    <CardDescription>Scrape {company.domain} for live signals and structured insights.</CardDescription>
                                </div>
                                {!enrichedData && !isEnriching && (
                                    <Button onClick={handleEnrich}>Enrich Profile</Button>
                                )}
                            </div>
                        </CardHeader>
                        <CardContent>
                            {isEnriching && (
                                <div className="space-y-4">
                                    <Skeleton className="h-4 w-full" />
                                    <Skeleton className="h-4 w-5/6" />
                                    <Skeleton className="h-4 w-4/6" />
                                    <div className="pt-4 flex gap-2">
                                        <Skeleton className="h-6 w-16 rounded-full" />
                                        <Skeleton className="h-6 w-20 rounded-full" />
                                        <Skeleton className="h-6 w-24 rounded-full" />
                                    </div>
                                </div>
                            )}

                            {enrichmentError && (
                                <div className="text-destructive font-medium">{enrichmentError}</div>
                            )}

                            {enrichedData && !isEnriching && (
                                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
                                    <div className="space-y-1">
                                        <h3 className="font-semibold text-sm text-primary uppercase tracking-wider">Summary</h3>
                                        <p className="text-sm">{enrichedData.summary}</p>
                                    </div>

                                    <div className="space-y-1">
                                        <h3 className="font-semibold text-sm text-primary uppercase tracking-wider">What They Do</h3>
                                        <ul className="list-disc pl-5 mt-2 space-y-1 text-sm text-muted-foreground">
                                            {enrichedData.whatTheyDo.map((item, idx) => (
                                                <li key={idx}>{item}</li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="space-y-2">
                                        <h3 className="font-semibold text-sm text-primary uppercase tracking-wider">Derived Signals</h3>
                                        <div className="flex flex-col gap-2">
                                            {enrichedData.derivedSignals.map((signal, idx) => (
                                                <div key={idx} className="bg-background border px-3 py-2 rounded-md">
                                                    <div className="font-medium text-sm flex items-center gap-2">
                                                        <BookmarkCheck className="h-4 w-4 text-green-500" />
                                                        {signal.signal}
                                                    </div>
                                                    <div className="text-xs text-muted-foreground mt-1 ml-6">{signal.rationale}</div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="pt-2">
                                        <div className="flex flex-wrap gap-2">
                                            {enrichedData.keywords.map((kw, idx) => (
                                                <Badge key={idx} variant="outline" className="bg-primary/5">{kw}</Badge>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Right Column: Notes & State (1/3 width) */}
                <div className="space-y-6">
                    <Card className="shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-lg">Analyst Notes</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <textarea
                                className="w-full min-h-[200px] p-3 text-sm rounded-md border bg-background focus:outline-none focus:ring-1 focus:ring-primary resize-none placeholder:text-muted-foreground"
                                placeholder="Add private diligence notes here..."
                                value={noteText}
                                onChange={(e) => setNoteText(e.target.value)}
                                onBlur={handleSaveNote}
                            />
                            <div className="text-xs text-muted-foreground mt-2 text-right">
                                Notes auto-save to local storage
                            </div>
                        </CardContent>
                    </Card>
                </div>

            </div>
        </div>
    );
}
