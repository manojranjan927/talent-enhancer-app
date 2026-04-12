"use client";

import React, { useState } from "react";
import { redirect } from "next/navigation";
import { DashboardShell } from "@/components/dashboard-shell";
import { Card, Container, SectionTitle, Shell } from "@/components/ui";
import { getSessionUser } from "@/lib/auth";
import { Upload, X, File } from "lucide-react";
import type { Material } from "@prisma/client";

export default function MaterialsPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [classId, setClassId] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [materials, setMaterials] = useState<any[]>([]);
  const [user, setUser] = useState<any>(null);

  React.useEffect(() => {
    const checkUser = async () => {
      const response = await fetch("/api/auth/me");
      if (!response.ok) {
        window.location.href = "/login";
        return;
      }
      const userData = await response.json();
      setUser(userData);
      fetchMaterials();
    };
    checkUser();
  }, []);

  async function fetchMaterials() {
    try {
      const response = await fetch("/api/materials");
      if (response.ok) {
        const data = await response.json();
        setMaterials(data);
      }
    } catch (error) {
      console.error("Error fetching materials:", error);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("classId", classId || "default-class");
      if (file) {
        formData.append("file", file);
      }

      const response = await fetch("/api/materials/upload", {
        method: "POST",
        body: formData
      });

      if (!response.ok) {
        const error = await response.json();
        setMessage(`Error: ${error.message}`);
        setLoading(false);
        return;
      }

      setMessage("Material uploaded successfully!");
      setTitle("");
      setDescription("");
      setClassId("");
      setFile(null);
      
      setTimeout(() => {
        setMessage("");
        fetchMaterials();
      }, 2000);
    } catch (error: any) {
      setMessage(`Error: ${error.message}`);
    }
    setLoading(false);
  }

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <Shell>
      <Container>
        <DashboardShell role={user.role} userName={user.name}>
          <div className="space-y-6">
            <SectionTitle title="Materials" description="Upload and manage class materials" />

            {/* Upload Form */}
            <Card className="p-5">
              <h3 className="mb-4 text-lg font-semibold">Upload New Material</h3>
              <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-zinc-700">Title</label>
                  <input
                    className="w-full rounded-2xl border border-zinc-200 px-4 py-3"
                    placeholder="Newton's Laws — Complete Notes"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-zinc-700">Class Name</label>
                  <input
                    className="w-full rounded-2xl border border-zinc-200 px-4 py-3"
                    placeholder="Class XI Physics"
                    value={classId}
                    onChange={(e) => setClassId(e.target.value)}
                    required
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm font-medium text-zinc-700">Description</label>
                  <textarea
                    className="min-h-28 w-full rounded-2xl border border-zinc-200 px-4 py-3"
                    placeholder="Short material description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>

                {/* File Upload */}
                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm font-medium text-zinc-700">Upload File (PDF, Video, PPT, DOC)</label>
                  <div className="relative rounded-3xl border-2 border-dashed border-zinc-300 p-8 text-center transition hover:border-brand-400">
                    <input
                      type="file"
                      className="absolute inset-0 cursor-pointer opacity-0"
                      onChange={(e) => setFile(e.target.files?.[0] || null)}
                      accept=".pdf,.mp4,.ppt,.pptx,.doc,.docx"
                    />
                    <div className="flex flex-col items-center gap-2">
                      <Upload className="h-8 w-8 text-zinc-400" />
                      <div className="text-sm font-medium text-zinc-700">Click to upload or drag and drop</div>
                      <div className="text-xs text-zinc-500">PDF, MP4, PPT, DOC up to 100MB</div>
                      {file && <div className="mt-2 text-sm text-brand-600">📎 {file.name}</div>}
                    </div>
                  </div>
                </div>

                {message && (
                  <div
                    className={`md:col-span-2 rounded-2xl px-4 py-3 text-sm ${
                      message.startsWith("Error")
                        ? "bg-rose-50 text-rose-700"
                        : "bg-green-50 text-green-700"
                    }`}
                  >
                    {message}
                  </div>
                )}

                <div className="md:col-span-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="rounded-2xl bg-brand-600 px-5 py-3 font-semibold text-white transition hover:bg-brand-700 disabled:opacity-60"
                  >
                    {loading ? "Uploading..." : "Upload Material"}
                  </button>
                </div>
              </form>
            </Card>

            {/* Materials List */}
            {materials.length > 0 && (
              <Card className="p-5">
                <h3 className="mb-4 text-lg font-semibold">Your Materials</h3>
                <div className="space-y-3">
                  {materials.map((material: any) => (
                    <div
                      key={material.id}
                      className="flex items-center justify-between rounded-2xl border border-zinc-200 p-4"
                    >
                      <div className="flex items-center gap-3">
                        <File className="h-5 w-5 text-brand-600" />
                        <div>
                          <div className="font-medium">{material.title}</div>
                          <div className="text-sm text-zinc-500">{material.classRoom?.title}</div>
                        </div>
                      </div>
                      <div className="text-xs text-zinc-400">{material.createdAt}</div>
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </div>
        </DashboardShell>
      </Container>
    </Shell>
  );
}
