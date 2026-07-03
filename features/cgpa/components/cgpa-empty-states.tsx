"use client";

import { motion } from "framer-motion";
import { Calculator, Plus } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";

interface CgpaEmptyStatesProps {
  onAddSemester: () => void;
}

export function CgpaEmptyStates({ onAddSemester }: CgpaEmptyStatesProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      <EmptyState
        icon={<Calculator className="size-6" />}
        title="No semesters yet"
        description="Add your first semester to start tracking your academic performance."
        action={
          <Button size="sm" onClick={onAddSemester}>
            <Plus className="size-3.5 mr-1" />
            Add Semester
          </Button>
        }
      />
    </motion.div>
  );
}
