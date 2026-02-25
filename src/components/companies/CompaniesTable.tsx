'use client';

import { useState } from 'react';
import { Company } from '@/types';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowUpDown } from 'lucide-react';

interface CompaniesTableProps {
    data: Company[];
    onRowClick?: (id: string) => void;
}

type SortConfig = { key: keyof Company | null, direction: 'asc' | 'desc' };

export function CompaniesTable({ data, onRowClick }: CompaniesTableProps) {
    const [sortConfig, setSortConfig] = useState<SortConfig>({ key: null, direction: 'asc' });
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8;

    // Sorting logic
    let sortedData = [...data];
    if (sortConfig.key) {
        sortedData.sort((a, b) => {
            const aValue = a[sortConfig.key!];
            const bValue = b[sortConfig.key!];

            if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
            if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
            return 0;
        });
    }

    // Pagination logic
    const totalPages = Math.ceil(sortedData.length / itemsPerPage);
    const indexOfLast = currentPage * itemsPerPage;
    const indexOfFirst = indexOfLast - itemsPerPage;
    const currentItems = sortedData.slice(indexOfFirst, indexOfLast);

    const requestSort = (key: keyof Company) => {
        let direction: 'asc' | 'desc' = 'asc';
        if (sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    };

    return (
        <div className="flex flex-col h-full overflow-hidden">
            <div className="flex-1 overflow-auto">
                <Table>
                    <TableHeader className="bg-muted/50 sticky top-0 z-10">
                        <TableRow>
                            <TableHead className="w-[280px]">
                                <Button variant="ghost" className="-ml-4 font-semibold" onClick={() => requestSort('name')}>
                                    Company <ArrowUpDown className="ml-2 h-4 w-4" />
                                </Button>
                            </TableHead>
                            <TableHead>Industry</TableHead>
                            <TableHead>Location</TableHead>
                            <TableHead>
                                <Button variant="ghost" className="-ml-4 font-semibold" onClick={() => requestSort('employeeCount')}>
                                    Employees <ArrowUpDown className="ml-2 h-4 w-4" />
                                </Button>
                            </TableHead>
                            <TableHead className="text-right">
                                <Button variant="ghost" className="font-semibold" onClick={() => requestSort('totalFunding')}>
                                    Funding (M) <ArrowUpDown className="ml-2 h-4 w-4" />
                                </Button>
                            </TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {currentItems.length > 0 ? (
                            currentItems.map((company) => (
                                <TableRow
                                    key={company.id}
                                    className="cursor-pointer hover:bg-muted/50"
                                    onClick={() => onRowClick && onRowClick(company.id)}
                                >
                                    <TableCell className="font-medium">
                                        <div className="flex flex-col">
                                            <span className="text-base">{company.name}</span>
                                            <span className="text-sm text-muted-foreground">{company.domain}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="secondary" className="font-normal">{company.industry}</Badge>
                                    </TableCell>
                                    <TableCell className="text-muted-foreground">{company.location}</TableCell>
                                    <TableCell>{company.employeeCount.toLocaleString()}</TableCell>
                                    <TableCell className="text-right font-medium">${company.totalFunding}M</TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                                    No companies found.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
                <div className="flex items-center justify-between px-4 py-3 border-t bg-muted/20 mt-auto">
                    <div className="text-sm text-muted-foreground">
                        Showing <span className="font-medium">{indexOfFirst + 1}</span> to <span className="font-medium">{Math.min(indexOfLast, data.length)}</span> of {' '}
                        <span className="font-medium">{data.length}</span> results
                    </div>
                    <div className="flex space-x-2">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                            disabled={currentPage === 1}
                        >
                            Previous
                        </Button>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                            disabled={currentPage === totalPages}
                        >
                            Next
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
}
