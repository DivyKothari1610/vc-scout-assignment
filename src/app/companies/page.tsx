'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Company } from '@/types';
import companiesData from '@/data/mockCompanies.json';
import { CompaniesTable } from '@/components/companies/CompaniesTable';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAppStore } from '@/store/useAppStore';
import { BookmarkPlus, Search } from 'lucide-react';

export default function CompaniesPage() {
    const router = useRouter();
    const { saveSearch } = useAppStore();
    const [search, setSearch] = useState('');
    const [industryFilter, setIndustryFilter] = useState('all');

    const handleSaveSearch = () => {
        if (!search && industryFilter === 'all') return;
        const name = `Search: ${search || 'Any'} in ${industryFilter}`;
        saveSearch(name, { search, industry: industryFilter });
    };

    // Derive unique industries for the dropdown filter
    const industries = Array.from(new Set(companiesData.map(c => c.industry))).sort();

    // Basic filtering logic
    const filteredCompanies = companiesData.filter((company: Company) => {
        const matchesSearch = company.name.toLowerCase().includes(search.toLowerCase()) ||
            company.description.toLowerCase().includes(search.toLowerCase());
        const matchesIndustry = industryFilter === 'all' || company.industry === industryFilter;

        return matchesSearch && matchesIndustry;
    });

    return (
        <div className="flex flex-col h-full p-8 max-w-7xl mx-auto space-y-6">
            <div className="flex flex-col space-y-2">
                <h1 className="text-3xl font-bold tracking-tight">Companies</h1>
                <p className="text-muted-foreground">
                    Discover and filter high-signal companies matching your thesis.
                </p>
            </div>

            <div className="flex items-center gap-4">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        type="search"
                        placeholder="Search by name or description..."
                        className="pl-9 bg-background"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <Select value={industryFilter} onValueChange={setIndustryFilter}>
                    <SelectTrigger className="w-[180px] bg-background">
                        <SelectValue placeholder="Industry" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Industries</SelectItem>
                        {industries.map(ind => (
                            <SelectItem key={ind} value={ind}>{ind}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                <Button variant="outline" onClick={() => { setSearch(''); setIndustryFilter('all'); }}>
                    Clear Filters
                </Button>
                <Button variant="secondary" onClick={handleSaveSearch} className="ml-2 gap-2">
                    <BookmarkPlus className="h-4 w-4" /> Save Search
                </Button>
            </div>

            <div className="flex-1 bg-background rounded-xl border shadow-sm flex flex-col overflow-hidden">
                <CompaniesTable data={filteredCompanies} onRowClick={(id) => router.push(`/companies/${id}`)} />
            </div>
        </div>
    );
}
