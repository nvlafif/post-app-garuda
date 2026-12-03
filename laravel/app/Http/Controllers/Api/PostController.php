<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Post;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PostController extends Controller
{
    /**
     * Menampilkan daftar seluruh post dengan server-side pagination (5 atau 10 per halaman).
     * HTTP 200 OK
     */
    public function index(Request $request): JsonResponse
    {
        $perPage = (int) $request->query('per_page', 5);

        if (! in_array($perPage, [5, 10], true)) {
            $perPage = 5;
        }

        $posts = Post::with('user:id,name,email')
            ->latest()
            ->paginate($perPage);

        return response()->json($posts, 200);
    }

    /**
     * Menampilkan detail satu post berdasarkan ID.
     * HTTP 200 OK / 404 Not Found
     */
    public function show(string $id): JsonResponse
    {
        $post = Post::with('user:id,name,email')->find($id);

        if (! $post) {
            return response()->json([
                'message' => 'Post not found.',
            ], 404);
        }

        return response()->json([
            'data' => $post,
        ], 200);
    }

    /**
     * Membuat post baru milik user yang sedang login.
     * HTTP 201 Created / 422 Unprocessable Content
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'content' => ['required', 'string'],
        ]);

        $post = Post::create([
            'user_id' => $request->user()->id,
            'title' => $validated['title'],
            'content' => $validated['content'],
        ]);

        $post->load('user:id,name,email');

        return response()->json([
            'message' => 'Post created successfully.',
            'data' => $post,
        ], 201);
    }

    /**
     * Mengedit post yang sudah ada (khusus pemilik post).
     * HTTP 200 OK / 403 Forbidden / 404 Not Found / 422 Unprocessable Content
     */
    public function update(Request $request, string $id): JsonResponse
    {
        $post = Post::find($id);

        if (! $post) {
            return response()->json([
                'message' => 'Post not found.',
            ], 404);
        }

        if ($post->user_id !== $request->user()->id) {
            return response()->json([
                'message' => 'Forbidden. You can only edit your own posts.',
            ], 403);
        }

        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'content' => ['required', 'string'],
        ]);

        $post->update($validated);
        $post->load('user:id,name,email');

        return response()->json([
            'message' => 'Post updated successfully.',
            'data' => $post,
        ], 200);
    }

    /**
     * Menghapus post (khusus pemilik post).
     * HTTP 200 OK / 403 Forbidden / 404 Not Found
     */
    public function destroy(Request $request, string $id): JsonResponse
    {
        $post = Post::find($id);

        if (! $post) {
            return response()->json([
                'message' => 'Post not found.',
            ], 404);
        }

        if ($post->user_id !== $request->user()->id) {
            return response()->json([
                'message' => 'Forbidden. You can only delete your own posts.',
            ], 403);
        }

        $post->delete();

        return response()->json([
            'message' => 'Post deleted successfully.',
        ], 200);
    }
}