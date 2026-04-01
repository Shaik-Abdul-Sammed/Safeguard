"use client"

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useFraudStore } from '@/store/useFraudStore';
import { RiskMeter } from '@/components/results/RiskMeter';
import { TextHighlighter } from '@/components/results/TextHighlighter';
import { ArrowLeft, Loader2, Check, AlertOctagon, Info, Image as ImageIcon, Sparkles, Scan, Eye, Database, FileText, AlignLeft, ShieldCheck, XCircle, Landmark as LandmarkIcon, SpellCheck, Mail, Paperclip, AlertTriangle, Smartphone, Search } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function ResultsPage() {
    const router = useRouter();
    const { result, isAnalyzing, inputText, image } = useFraudStore();

    useEffect(() => {
        if (!isAnalyzing && !result && !inputText && !image) {
            router.push('/analyze');
        }
    }, [isAnalyzing, result, inputText, image, router]);

    if (isAnalyzing) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
                <Loader2 className="w-16 h-16 text-primary animate-spin" />
                <div>
                    <h2 className="text-2xl font-bold">Analyzing Content...</h2>
                    <p className="text-muted-foreground">Consulting Gemini 1.5 Flash (Multi-Modal) & verifying patterns.</p>
                </div>
            </div>
        );
    }

    if (!result) return null;

    // Stagger animation variants
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    const isSafeImage = result.image_analysis?.is_safe_content;
    const ocrTextRisk = result.image_analysis?.ocr_text_risk;
    // Assume backend now returns result.image_analysis.ocr_text (string) if OCR found text
    const ocrText = result.image_analysis?.ocr_text || '';
    // Only mark as safe if image is safe, ocr risk is low, AND no OCR text is detected
    const isImageOnlyNormal = image && isSafeImage && ocrTextRisk === 'Low' && (!ocrText || ocrText.trim() === '');

    // Google Search Comparison Function
    const handleGoogleSearch = () => {
        // Extract key phrases from the text for better search results
        const searchText = inputText || '';
        const truncatedText = searchText.substring(0, 200); // Limit to 200 chars for URL
        const searchQuery = `is this fraud scam: ${truncatedText}`;
        const encodedQuery = encodeURIComponent(searchQuery);
        const googleSearchUrl = `https://www.google.com/search?q=${encodedQuery}`;
        window.open(googleSearchUrl, '_blank');
    };

    // If image is present, is_safe_content is true, and ocr_text_risk is 'Low', show a clear normal/safe verdict and skip fraud details
    if (isImageOnlyNormal) {
        return (
            <div className="max-w-2xl mx-auto py-16 text-center">
                <div className="inline-flex items-center gap-3 bg-green-100 text-green-800 px-6 py-3 rounded-2xl border border-green-300 mb-6">
                    <ShieldCheck className="w-8 h-8" />
                    <span className="text-2xl font-bold">Image is Safe</span>
                </div>
                <div className="mb-4">
                    <img src={image} alt="Analyzed" className="mx-auto rounded-lg border border-border object-cover max-h-64" />
                </div>
                <h2 className="text-xl font-semibold mb-2">No text detected in the image.</h2>
                <p className="text-muted-foreground mb-6">No fraud or scam indicators found. This image appears normal and safe.</p>
                <Link href="/analyze" className="inline-block mt-4 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium text-lg transition-colors shadow-sm">Analyze Another</Link>
            </div>
        );
    }

    // ...existing code...
}
