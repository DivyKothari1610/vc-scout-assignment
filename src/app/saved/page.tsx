'use client';

import { useAppStore } from '@/store/useAppStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trash2, Search, Play } from 'lucide-react';

export default function SavedSearchesPage() {
    const { savedSearches, removeSavedSearch } = useAppStore();

    return (
        <div className="flex flex-col h-full p-8 max-w-5xl mx-auto space-y-6">
            <div className="flex flex-col space-y-2">
                <h1 className="text-3xl font-bold tracking-tight">Saved Searches</h1>
                <p className="text-muted-foreground">Quickly access your persistent thesis-driven queries.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {savedSearches.length === 0 ? (
                    <div className="col-span-full text-center p-12 bg-background border rounded-xl text-muted-foreground">
                        No saved searches yet. Save your filters from the Companies page.
                    </div>
                ) : (
                    savedSearches.map(search => (
                        <Card key={search.id} className="shadow-sm">
                            <CardHeader className="flex flex-row items-start justify-between pb-2">
                                <CardTitle className="text-lg flex items-center gap-2">
                                    <Search className="h-5 w-5 text-muted-foreground" />
                                    {search.name}
                                </CardTitle>
                                <div className="flex gap-1">
                                    <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10" onClick={() => removeSavedSearch(search.id)}>
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            </CardHeader>
                            <CardContent className="pt-2">
                                <div className="text-sm text-muted-foreground mb-4 font-mono bg-muted/50 p-2 rounded">
                                    {JSON.stringify(search.filters)}
                                </div>
                                <Button className="w-full">
                                    <Play className="mr-2 h-4 w-4" /> Re-run Search
                                </Button>
                            </CardContent>
                        </Card>
                    ))
                )}
            </div>
        </div>
    );
}
