
from .serializers import NoteSerializer
from .models import Note
from rest_framework.response import Response

def getNotesUtil(request):
    notes=Note.objects.all().order_by('-updated')
    serializers=NoteSerializer(notes,many=True)
    return Response(serializers.data)

def createNoteUtil(request):
    data=request.data
    serializer=NoteSerializer(data=data,many=False)
    serializer.is_valid()
    serializer.save()
    return Response(serializer.data)
            
def getNoteUtil(request,pk):
    note=Note.objects.get(id=pk)
    serializer=NoteSerializer(note,many=False)
    return Response(serializer.data)

def updateNoteUtil(request,pk):
    data=request.data
    note=Note.objects.get(id=pk)
    serializer=NoteSerializer(instance=note,data=data)
    serializer.is_valid()
    serializer.save()
    return Response(serializer.data)

def deleteNoteUtil(request,pk):
    note=Note.objects.get(id=pk)
    note.delete()
    return Response("Note Deleted Successfylly......!")