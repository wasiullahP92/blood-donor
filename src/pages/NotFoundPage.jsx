import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button, Card, Heading, Text } from '../components/common';

export function NotFoundPage() {
  return (
    <div className="mx-auto flex max-w-xl items-center justify-center px-4 py-20">
      <Card className="w-full space-y-4 py-12 text-center">
        <p className="font-[var(--font-display)] text-5xl font-extrabold text-[#D62839]">
          404
        </p>
        <Heading as="h1" size="h3">
          Page not found
        </Heading>
        <Text variant="muted">
          The page you are looking for doesn&apos;t exist or has been moved.
        </Text>
        <div className="pt-2">
          <Link to="/">
            <Button leftIcon={ArrowLeft}>Back to Home</Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
