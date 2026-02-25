'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/store/useAppStore';
import companiesData from '@/data/mockCompanies.json';
import { Trash2, Download, Plus, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export default function ListsPage() {
    const router = useRouter();
    const { lists, addList, removeList, removeCompanyFromList } = useAppStore();
    const [newListName, setNewListName] = useState('');

    const handleCreateList = () => {
        if (!newListName.trim()) return;
        addList(newListName.trim());
        setNewListName('');
    };

    const exportCsv = (listId: string, listName: string, companyIds: string[]) => {
        const listCompanies = companiesData.filter(c => companyIds.includes(c.id));

        if (listCompanies.length === 0) return;

        const headers = ['Name', 'Domain', 'Industry', 'Funding Stage'];
        const rows = listCompanies.map(c =>
            [c.name, c.domain, c.industry, c.fundingStage].map(v => `"${v}"`).join(',')
        );

        const csvContent = [headers.join(','), ...rows].join('\n');
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);

        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `${listName.replace(/\s+/g, '_')}_export.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="flex flex-col h-full overflow-y-auto p-8 max-w-6xl mx-auto space-y-8">
            <div className="flex flex-col space-y-2">
                <h1 className="text-3xl font-bold tracking-tight">My Lists</h1>
                <p className="text-muted-foreground">Manage target lists, monitor prospects, and export to CSV.</p>
            </div>

            <div className="flex items-center gap-4 bg-background p-4 rounded-xl border shadow-sm">
                <Input
                    placeholder="New list name (e.g., 'Q3 Hot SaaS')"
                    value={newListName}
                    onChange={(e) => setNewListName(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleCreateList()}
                    className="max-w-sm"
                />
                <Button onClick={handleCreateList}><Plus className="mr-2 h-4 w-4" /> Create List</Button>
            </div>

            <div className="grid grid-cols-1 gap-6">
                {lists.length === 0 ? (
                    <div className="text-center p-12 bg-background border rounded-xl text-muted-foreground">
                        No lists created yet. Create one above and add companies from their profile.
                    </div>
                ) : (
                    lists.map(list => (
                        <Card key={list.id} className="shadow-sm">
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-xl">{list.name}</CardTitle>
                                <div className="flex items-center gap-2">
                                    <Button variant="outline" size="sm" onClick={() => exportCsv(list.id, list.name, list.companyIds)}>
                                        <Download className="mr-2 h-4 w-4" /> Export CSV
                                    </Button>
                                    <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10" onClick={() => removeList(list.id)}>
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            </CardHeader>
                            <CardContent>
                                {list.companyIds.length === 0 ? (
                                    <p className="text-sm text-muted-foreground italic py-4">List is empty.</p>
                                ) : (
                                    <div className="border rounded-md mt-4">
                                        <Table>
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead>Company</TableHead>
                                                    <TableHead>Industry</TableHead>
                                                    <TableHead className="w-[100px]"></TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {companiesData.filter(c => list.companyIds.includes(c.id)).map(company => (
                                                    <TableRow key={company.id}>
                                                        <TableCell className="font-medium cursor-pointer hover:underline" onClick={() => router.push(`/companies/${company.id}`)}>
                                                            {company.name}
                                                        </TableCell>
                                                        <TableCell>{company.industry}</TableCell>
                                                        <TableCell className="text-right">
                                                            <Button variant="ghost" size="sm" onClick={() => removeCompanyFromList(list.id, company.id)}>
                                                                Remove
                                                            </Button>
                                                        </TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    ))
                )}
            </div>
        </div>
    );
}
