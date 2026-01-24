'use client';

import React, { useState, useCallback } from 'react';
import { Button } from '@shadcn/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@shadcn/ui/popover';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@shadcn/ui/command';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@shadcn/ui/tooltip';
import { Check, ChevronsUpDown, FunnelX} from 'lucide-react';
import { cn } from 'utils';
import { useTranslations } from 'next-intl';

type MultiSelectComboboxThemeProps = {
  value?: string[];
  onValueChange?: (value: string[]) => void;
  className?: string;
};

export default function MultiSelectComboboxTheme({
  value = [],
  onValueChange,
  className,
}: MultiSelectComboboxThemeProps) {
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const t = useTranslations('Landing');

  const AVAILABLE_THEMES = [
    { value: 'economy', label: t('themeEconomy') },
    { value: 'party', label: t('themeParty') },
    { value: 'strategy', label: t('themeStrategy') },
    { value: 'family', label: t('themeFamily') },
    { value: 'war', label: t('themeWar') },
    { value: 'creative', label: t('themeCreative') },
    { value: 'words', label: t('themeWords') },
  ];

  // Filter themes based on search term
  const filteredThemes = AVAILABLE_THEMES.filter((theme) =>
    theme.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelect = useCallback(
    (selectedValue: string) => {
      const newValue = value.includes(selectedValue)
        ? value.filter((v) => v !== selectedValue)
        : [...value, selectedValue];
      onValueChange?.(newValue);
    },
    [value, onValueChange]
  );

  const handleClear = useCallback(() => {
    onValueChange?.([]);
  }, [onValueChange]);

  return (
    <div className={cn('flex items-center gap-2 w-full sm:w-[250px]', className)}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className={cn(
              'justify-between text-left font-normal',
              value.length > 0 ? 'flex-1' : 'w-full',
              !value.length && 'text-muted-foreground'
            )}
          >
            {value.length === 0
              ? t('selectTheme')
              : `${value.length} ${value.length > 1 ? t('themesSelected') : t('themeSelected')}`}
            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[250px] p-0" align="start">
          <Command shouldFilter={false}>
            <CommandInput
              placeholder={t('searchThemes')}
              value={searchTerm}
              onValueChange={setSearchTerm}
            />
            <CommandList>
              <CommandEmpty>{t('noThemeFound')}</CommandEmpty>
              <CommandGroup>
                {filteredThemes.map((theme) => (
                  <CommandItem
                    key={theme.value}
                    value={theme.value}
                    onSelect={handleSelect}
                  >
                    <Check
                      className={cn(
                        'mr-2 h-4 w-4',
                        value.includes(theme.value)
                          ? 'opacity-100'
                          : 'opacity-0'
                      )}
                    />
                    {theme.label}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>

      {/* Clear Filters Button */}
      {value.length > 0 && (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="h-10 w-10"
                onClick={handleClear}
              >
                <FunnelX className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Clear filters</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      )}
    </div>
  );
}
