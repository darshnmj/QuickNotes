from django.shortcuts import render
from django.http import JsonResponse
from rest_framework.response import Response

from rest_framework.decorators import api_view

from .models import Note
from .serializers import NoteSerializer
from .utils import getNotesUtil,getNoteUtil,updateNoteUtil,deleteNoteUtil,createNoteUtil
# Create your views here.

@api_view(['GET'])
def getRoutes(request):
    
    routes = [
        {
            'Endpoint': '/notes/',
            'method': 'GET',
            'body': None,
            'description': 'Returns an array of notes'
        },
        {
            'Endpoint': '/notes/id',
            'method': 'GET',
            'body': None,
            'description': 'Returns a single note object'
        },
        {
            'Endpoint': '/notes/create/',
            'method': 'POST',
            'body': {'body': ""},
            'description': 'Creates new note with data sent in post request'
        },
        {
            'Endpoint': '/notes/id/update/',
            'method': 'PUT',
            'body': {'body': ""},
            'description': 'Creates an existing note with data sent in post request'
        },
        {
            'Endpoint': '/notes/id/delete/',
            'method': 'DELETE',
            'body': None,
            'description': 'Deletes and exiting note'
        },
    ]

    return Response(routes)
   
   
@api_view(['GET','POST'])
def getNotes(request):
    if request.method == 'GET':
        return getNotesUtil(request)
    
    if request.method == 'POST':
        return createNoteUtil(request)


@api_view(['GET','PUT','DELETE'])
def getNote(request,pk):
    if request.method == 'GET':
        return getNoteUtil(request,pk)

    if request.method == 'PUT':
        return updateNoteUtil(request,pk)
    
    if request.method == 'DELETE':
        return deleteNoteUtil(request,pk)
        
# @api_view(['POST'])
# def createNote(request):
#     data=request.data
#     serializer=NoteSerializer(data=data,many=False)
#     serializer.is_valid()
#     serializer.save()
#     return Response(serializer.data)

# @api_view(['PUT'])
# def updateNote(request,pk):
#     data=request.data
#     note=Note.objects.get(id=pk)
#     serializer=NoteSerializer(instance=note,data=data)
#     serializer.is_valid()
#     serializer.save()
#     return Response(serializer.data)


# @api_view(['DELETE'])
# def deleteNote(request,pk):
#     note=Note.objects.get(id=pk)
#     note.delete()
#     return Response("Note Deleted Successfylly......!")
    