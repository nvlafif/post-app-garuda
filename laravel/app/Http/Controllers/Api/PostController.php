<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Post;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PostController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $requestedPerPage = (int) $request->query('per_page', 5);
        $perPage = in_array($requestedPerPage, [5, 10], true) ? $requestedPerPage : 5;

        $query = Post::with('user:id,name,email')->latest();

        if ($request->boolean('mine')) {
            $query->where('user_id', $request->user()->id);
        }

        $posts = $query->paginate($perPage);

        return response()->json($posts, 200);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'content' => ['required', 'string'],
        ]);

        $post = $request->user()->posts()->create($validated);
        $post->load('user:id,name,email');

        return response()->json([
            'message' => 'Post berhasil dibuat.',
            'data' => $post,
        ], 201);
    }

    public function show(string $id): JsonResponse
    {
        $post = Post::with('user:id,name,email')->findOrFail($id);

        return response()->json([
            'data' => $post,
        ], 200);
    }

    public function update(Request $request, string $id): JsonResponse
    {
        $post = Post::findOrFail($id);

        if ((int) $post->user_id !== (int) $request->user()->id) {
            return response()->json([
                'message' => 'Anda tidak memiliki izin untuk mengubah post ini.',
            ], 403);
        }

        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'content' => ['required', 'string'],
        ]);

        $post->update($validated);
        $post->load('user:id,name,email');

        return response()->json([
            'message' => 'Post berhasil diperbarui.',
            'data' => $post,
        ], 200);
    }

    public function destroy(Request $request, string $id): JsonResponse
    {
        $post = Post::findOrFail($id);

        if ((int) $post->user_id !== (int) $request->user()->id) {
            return response()->json([
                'message' => 'Anda tidak memiliki izin untuk menghapus post ini.',
            ], 403);
        }

        $post->delete();

        return response()->json([
            'message' => 'Post berhasil dihapus.',
        ], 200);
    }
}